import genToken from "../config/token.js"
import getSupabase from "../config/supabase.js"


export const googleAuth = async (req,res) => {
    try {
        const supabase = getSupabase()
        const {name , email} = req.body

        // Check if user exists
        let { data: user, error: findError } = await supabase
            .from('users')
            .select('*')
            .eq('email', email)
            .single()

        if (findError && findError.code !== 'PGRST116') {
            // PGRST116 = "no rows found" which is fine for new users
            throw findError
        }

        if(!user){
            // Create new user
            const { data: newUser, error: createError } = await supabase
                .from('users')
                .insert({ name, email })
                .select()
                .single()

            if (createError) throw createError
            user = newUser
        }

        let token = await genToken(user.id)
        res.cookie("token" , token , {
            httpOnly:true,
            secure:false,
            sameSite:"strict",
            maxAge:7 * 24 * 60 * 60 * 1000
        })

        return res.status(200).json(user)



    } catch (error) {
        return res.status(500).json({message:`Google auth error ${error}`})
    }
    
}

export const logOut = async (req,res) => {
    try {
        await res.clearCookie("token")
        return res.status(200).json({message:"LogOut Successfully"})
    } catch (error) {
         return res.status(500).json({message:`Logout error ${error}`})
    }
    
}