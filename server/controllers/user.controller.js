import getSupabase from "../config/supabase.js"


export const getCurrentUser = async (req,res) => {
    try {
        const supabase = getSupabase()
        const userId = req.userId

        const { data: user, error } = await supabase
            .from('users')
            .select('*')
            .eq('id', userId)
            .single()

        if (error || !user) {
            return res.status(404).json({message:"user does not found"})
        }
        return res.status(200).json(user)
    } catch (error) {
         return res.status(500).json({message:`failed to get currentUser ${error}`})
    }
}