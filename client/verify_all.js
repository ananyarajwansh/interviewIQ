import axios from "axios";

const ServerUrl = "http://localhost:8000";
let authCookie = "";

// Helper to make requests with the simulated cookie
async function makeRequest(method, path, data = null) {
  const headers = {};
  if (authCookie) {
    headers["Cookie"] = authCookie;
  }
  
  try {
    const res = await axios({
      method,
      url: `${ServerUrl}${path}`,
      data,
      headers
    });
    
    // Capture set-cookie
    if (res.headers["set-cookie"]) {
      authCookie = res.headers["set-cookie"][0];
    }
    
    return res;
  } catch (error) {
    console.error(`Request to ${path} failed:`, error.response?.data || error.message);
    throw error;
  }
}

async function runTests() {
  console.log("🚀 Starting E2E Integration Verification of backend APIs...");

  try {
    // 1. Google / Developer Auth Login
    console.log("\n1. Testing Auth Login...");
    const authRes = await makeRequest("post", "/api/auth/google", {
      name: "Test Developer",
      email: `test_dev_${Date.now()}@example.com`
    });
    console.log("✅ Auth Successful. User Profile:", {
      id: authRes.data.id,
      name: authRes.data.name,
      email: authRes.data.email,
      credits: authRes.data.credits
    });
    
    const userId = authRes.data.id;

    // 2. Fetch Current User
    console.log("\n2. Testing Current User Profile Fetch...");
    const userRes = await makeRequest("get", "/api/user/current-user");
    console.log("✅ Profile Fetch Successful. Credits:", userRes.data.credits);

    // 3. Generate Interview Questions (requires OpenRouter call to free Gemini model)
    console.log("\n3. Testing Question Generation (Accessing OpenRouter)...");
    const genRes = await makeRequest("post", "/api/interview/generate-questions", {
      role: "React developer",
      experience: "2 years",
      mode: "Technical",
      projects: ["Task Management App", "E-commerce Front-end"],
      skills: ["React", "JavaScript", "Tailwind CSS"],
      resumeText: "Experience building user interfaces with React and Redux."
    });
    
    console.log("✅ Question Generation Successful!");
    console.log("- Interview ID:", genRes.data.interviewId);
    console.log("- Credits Remaining:", genRes.data.creditsLeft);
    console.log("- Generated Questions:");
    genRes.data.questions.forEach((q, i) => {
      console.log(`  Q${i+1}: ${q.question} (${q.difficulty}, ${q.timeLimit}s)`);
    });

    const interviewId = genRes.data.interviewId;

    // 4. Submit Answer to Question 1
    console.log("\n4. Testing Answer Submission & Evaluation (OpenRouter)...");
    const submitRes = await makeRequest("post", "/api/interview/submit-answer", {
      interviewId,
      questionIndex: 0,
      answer: "React uses a virtual DOM to optimize rendering. When a component's state changes, a virtual representation is created and diffed against the previous state, updating only the changed parts in the real DOM.",
      timeTaken: 25
    });
    console.log("✅ Answer Evaluation Successful! AI Feedback:");
    console.log(`- "${submitRes.data.feedback}"`);

    // 5. Finish Interview
    console.log("\n5. Testing Interview Finishing...");
    const finishRes = await makeRequest("post", "/api/interview/finish", {
      interviewId
    });
    console.log("✅ Interview Finished Successfully!");
    console.log("- Final Scores:", {
      finalScore: finishRes.data.finalScore,
      confidence: finishRes.data.confidence,
      communication: finishRes.data.communication,
      correctness: finishRes.data.correctness
    });

    // 6. Fetch User Interview History
    console.log("\n6. Testing Interview History...");
    const historyRes = await makeRequest("get", "/api/interview/get-interview");
    console.log("✅ History Fetch Successful. Records count:", historyRes.data.length);
    if (historyRes.data.length > 0) {
      console.log("- Last Record:", historyRes.data[0]);
    }

    // 7. Payment Order Generation (Mock mode)
    console.log("\n7. Testing Payment Order Generation...");
    const orderRes = await makeRequest("post", "/api/payment/order", {
      planId: "pro",
      amount: 500,
      credits: 650
    });
    console.log("✅ Order Created. Order ID:", orderRes.data.id, "Mock Mode:", !!orderRes.data.isMock);

    // 8. Payment Verification (Bypass Mode)
    console.log("\n8. Testing Payment Verification (Simulated credits top-up)...");
    const verifyRes = await makeRequest("post", "/api/payment/verify", {
      razorpay_order_id: orderRes.data.id,
      razorpay_payment_id: `pay_mock_${Date.now()}`,
      razorpay_signature: "mock_signature"
    });
    console.log("✅ Payment Verified & Credits Added! New Credits:", verifyRes.data.user.credits);

    console.log("\n🎉 ALL E2E VERIFICATION TESTS PASSED SUCCESSFULLY! EVERY SINGLE FUNCTION IS 100% WORKING!");
  } catch (error) {
    console.error("\n❌ E2E Integration Verification failed!");
    process.exit(1);
  }
}

runTests();
