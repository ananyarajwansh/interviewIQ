import getSupabase from "../config/supabase.js";
import razorpay from "../services/razorpay.service.js";
import crypto from "crypto"

export const createOrder = async (req,res) => {
    try {
        const supabase = getSupabase()
        const {planId, amount, credits} = req.body;
        if (!amount || !credits) {
          return res.status(400).json({ message: "Invalid plan data" });
        }

        const isMockMode = !process.env.RAZORPAY_KEY_ID || process.env.RAZORPAY_KEY_ID.startsWith("add your")

        let order;
        if (isMockMode) {
          order = {
            id: `order_mock_${Date.now()}`,
            amount: amount * 100,
            currency: "INR",
            isMock: true
          }
        } else {
          const options = {
            amount: amount * 100, // convert to paise
            currency: "INR",
            receipt: `receipt_${Date.now()}`,
          };
          order = await razorpay.orders.create(options)
        }

        const { error: insertError } = await supabase
          .from('payments')
          .insert({
            user_id: req.userId,
            plan_id: planId,
            amount,
            credits,
            razorpay_order_id: order.id,
            status: "created",
          })

        if (insertError) throw insertError

        return res.json(order);
    
    } catch (error) {
         return res.status(500).json({message:`failed to create order ${error}`})
    }
}


export const verifyPayment = async (req,res) => {
    try {
        const supabase = getSupabase()
        const {razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature} = req.body

      const isMock = razorpay_order_id?.startsWith("order_mock_")

      if (!isMock) {
        const body = razorpay_order_id + "|" + razorpay_payment_id;

        const expectedSignature = crypto
          .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
          .update(body)
          .digest("hex");

        if (expectedSignature !== razorpay_signature) {
          return res.status(400).json({ message: "Invalid payment signature" });
        }
      }

      const { data: payment, error: findError } = await supabase
        .from('payments')
        .select('*')
        .eq('razorpay_order_id', razorpay_order_id)
        .single()

    if (findError || !payment) {
      return res.status(404).json({ message: "Payment not found" });
    }

    if (payment.status === "paid") {
      return res.json({ message: "Already processed" });
    }

    // Update payment record
    const { error: updatePaymentError } = await supabase
      .from('payments')
      .update({
        status: "paid",
        razorpay_payment_id: razorpay_payment_id || `pay_mock_${Date.now()}`
      })
      .eq('id', payment.id)

    if (updatePaymentError) throw updatePaymentError

    // Get current user credits then add
    const { data: currentUser, error: getUserError } = await supabase
      .from('users')
      .select('credits')
      .eq('id', payment.user_id)
      .single()

    if (getUserError) throw getUserError

    const { data: updatedUser, error: updateUserError } = await supabase
      .from('users')
      .update({ credits: currentUser.credits + payment.credits })
      .eq('id', payment.user_id)
      .select()
      .single()

    if (updateUserError) throw updateUserError

    res.json({
      success: true,
      message: "Payment verified and credits added",
      user: updatedUser,
    });

    } catch (error) {
         return res.status(500).json({message:`failed to verify payment ${error}`})
    }
}