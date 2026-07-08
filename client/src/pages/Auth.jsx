import React, { useState } from 'react'
import { BsRobot } from "react-icons/bs";
import { IoSparkles } from "react-icons/io5";
import { motion } from "motion/react"
import { FcGoogle } from "react-icons/fc";
import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../utils/firebase';
import axios from 'axios';
import { ServerUrl } from '../App';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setUserData } from '../redux/userSlice';

function Auth({isModel = false}) {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { userData } = useSelector((state) => state.user)
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [loading, setLoading] = useState(false)
    const [errorMsg, setErrorMsg] = useState("")

    React.useEffect(() => {
        if (userData && !isModel) {
            navigate("/")
        }
    }, [userData, isModel, navigate])

    const handleGoogleAuth = async () => {
        try {
            setErrorMsg("")
            const response = await signInWithPopup(auth,provider)
            let User = response.user
            let name = User.displayName
            let email = User.email
            const result = await axios.post(ServerUrl + "/api/auth/google" , {name , email} , {withCredentials:true})
            dispatch(setUserData(result.data))
        } catch (error) {
            console.log(error)
            dispatch(setUserData(null))
            setErrorMsg("Google Sign-In failed or was cancelled. Try Local Developer Sign-In below!")
        }
    }

    const handleLocalAuth = async (e) => {
        e.preventDefault()
        if (!name.trim() || !email.trim()) {
            setErrorMsg("Please fill in both Name and Email.")
            return
        }
        setLoading(true)
        setErrorMsg("")
        try {
            const result = await axios.post(ServerUrl + "/api/auth/google" , {name, email} , {withCredentials:true})
            dispatch(setUserData(result.data))
        } catch (error) {
            console.log(error)
            setErrorMsg(error.response?.data?.message || "Sign-In failed.")
        } finally {
            setLoading(false)
        }
    }

  return (
    <div className={`
      w-full 
      ${isModel ? "py-4" : "min-h-screen bg-[#f3f3f3] flex items-center justify-center px-6 py-20"}
    `}>
        <motion.div 
        initial={{opacity:0 , y:-40}} 
        animate={{opacity:1 , y:0}} 
        transition={{duration:1.05}}
        className={`
        w-full 
        ${isModel ? "max-w-md p-8 rounded-3xl" : "max-w-lg p-12 rounded-[32px]"}
        bg-white shadow-2xl border border-gray-200
      `}>
            <div className='flex items-center justify-center gap-3 mb-6'>
                <div className='bg-black text-white p-2 rounded-lg'>
                    <BsRobot size={18}/>
                </div>
                <h2 className='font-semibold text-lg'>InterviewIQ.AI</h2>
            </div>

            <h1 className='text-2xl md:text-3xl font-semibold text-center leading-snug mb-4'>
                Continue with
                <span className='bg-green-100 text-green-600 px-3 py-1 rounded-full inline-flex items-center gap-2'>
                    <IoSparkles size={16}/>
                    AI Smart Interview
                </span>
            </h1>

            <p className='text-gray-500 text-center text-sm md:text-base leading-relaxed mb-6'>
                Sign in to start AI-powered mock interviews, track your progress, and unlock detailed performance insights.
            </p>

            {errorMsg && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-xl text-center">
                    {errorMsg}
                </div>
            )}

            {/* Google Authentication */}
            <motion.button 
            onClick={handleGoogleAuth}
            whileHover={{opacity:0.9 , scale:1.02}}
            whileTap={{opacity:1 , scale:0.98}}
            className='w-full flex items-center justify-center gap-3 py-3.5 bg-black text-white rounded-full font-semibold shadow-md hover:shadow-lg transition duration-200 cursor-pointer text-sm md:text-base'>
                <FcGoogle size={20}/>
                Continue with Google
            </motion.button>

            <div className="flex items-center my-8">
                <div className="flex-grow border-t border-gray-200/80"></div>
                <span className="mx-4 text-gray-400 text-xs font-medium uppercase tracking-wider">or</span>
                <div className="flex-grow border-t border-gray-200/80"></div>
            </div>

            {/* Local Developer Login Form */}
            <div className="bg-gray-50/50 border border-gray-150 rounded-2xl p-6">
                <form onSubmit={handleLocalAuth} className="space-y-4">
                    <div className="mb-2">
                        <h3 className="text-sm font-bold text-gray-800">Developer Access</h3>
                        <p className="text-xs text-gray-400 mt-0.5">Quickly sign in locally without configuring accounts.</p>
                    </div>
                    
                    <div className="relative">
                        <input 
                            type="text" 
                            placeholder="Full Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full pl-4 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 outline-none transition text-sm text-gray-800 placeholder-gray-400"
                        />
                    </div>

                    <div className="relative">
                        <input 
                            type="email" 
                            placeholder="Email Address"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-4 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 outline-none transition text-sm text-gray-800 placeholder-gray-400"
                        />
                    </div>

                    <motion.button 
                    type="submit"
                    disabled={loading}
                    whileHover={{scale:1.01}}
                    whileTap={{scale:0.99}}
                    className="w-full py-3 bg-gradient-to-r from-emerald-600 to-teal-500 text-white rounded-xl shadow-sm hover:shadow-md font-bold text-sm transition duration-200 cursor-pointer disabled:opacity-50">
                        {loading ? "Authorizing access..." : "Enter Developer Sandbox"}
                    </motion.button>
                </form>
            </div>
        </motion.div>
    </div>
  )
}

export default Auth;
