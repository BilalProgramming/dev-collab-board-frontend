import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { signup } from "../Services/api"
import { toast } from "react-toastify"
import Loader from "../ReusableComponents/Loader"
import InputField from "../ReusableComponents/InputField"
import { Label } from "@/components/ui/label"; // shadcn label
import { Input } from "@/components/ui/input";
import { Rocket } from "lucide-react"
import { Loader2 } from "lucide-react"
import { motion } from "framer-motion"

import { useState } from "react"
import { useNavigate,Link } from "react-router-dom"

const Signup = () => {
    const navigate=useNavigate()
    const [loading,setLoading]=useState(false)
    const [formData,setFormData]=useState(
        {name:'',email:'',password:''}
    )

    const handleChange=(e)=>{
        const {name,value}=e.target
        setFormData((prev)=>({...prev,[name]:value}))

    }

    const handleSubmit=async()=>{
        if(!formData.name || !formData.email || !formData.password){
            toast.error('Please fill all the fields')
            return
        }
        setLoading(true)
       
        try{
            const result=await signup(formData)
            console.log('api resp',result?.status);
            console.log('result?.data?.data?.message',result?.data?.msg);
            
            if(result?.status=='200'){
                toast.success(result?.data?.msg || 'Signup successful')
                setFormData({name:'',email:'',password:''})
                navigate('/login')
                
            }

        }catch(error){
           
            
            toast.error(error?.response?.data?.message || 'Signup failed')

        }finally{
            setLoading(false)
        }
        
    }


  return (
   <div className="min-h-screen grid lg:grid-cols-2 bg-white dark:bg-zinc-950">
      
      {/* RIGHT SIDE (Form First on Mobile) */}
      <div className="flex items-center justify-center p-8 lg:p-12 order-2 lg:order-1">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-[400px] space-y-8"
        >
          <div className="space-y-2 text-center lg:text-left">
            <h1 className="text-3xl font-bold tracking-tight">Create an account</h1>
            <p className="text-muted-foreground text-sm">
              Join DevCollab and start managing your projects efficiently.
            </p>
          </div>

          <div className="grid gap-5">
            {/* Name Field */}
            <div className="grid gap-2">
              <Label htmlFor="name">Full Name</Label>
              <Input 
                id="name"
                name="name"
                
                onChange={handleChange}
                placeholder="Muhammad Bilal" 
                className="h-11 border-zinc-200 focus-visible:ring-blue-600 transition-all"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            {/* Email Field */}
            <div className="grid gap-2">
              <Label htmlFor="email">Email Address</Label>
              <Input 
                id="email"
                name="email"
                type="email"
                placeholder="name@example.com" 
                className="h-11 border-zinc-200 focus-visible:ring-blue-600 transition-all"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            {/* Password Field */}
            <div className="grid gap-2">
              <Label htmlFor="password">Password</Label>
              <Input 
              name="password"
                id="password"
                type="password"
                placeholder="••••••••"
                className="h-11 border-zinc-200 focus-visible:ring-blue-600 transition-all"
                value={formData.password}
                onChange={handleChange}
              />
              <p className="text-[11px] text-muted-foreground">
                Must be at least 8 characters long.
              </p>
            </div>

            <Button 
              disabled={loading} 
              onClick={handleSubmit}
              className="w-full h-11 bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-50 dark:text-zinc-900 shadow-xl shadow-zinc-200 dark:shadow-none transition-transform active:scale-[0.98]"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating account...
                </>
              ) : (
                "Get Started Free"
              )}
            </Button>
          </div>

          <div className="text-center text-sm text-zinc-500">
            Already have an account?{" "}
            <Link to="/login" className="font-medium text-blue-600 hover:underline underline-offset-4">
              Sign in
            </Link>
          </div>
        </motion.div>
      </div>

      {/* LEFT SIDE (Hero Visual) */}
      <div className="hidden lg:flex relative bg-zinc-50 dark:bg-zinc-900 items-center justify-center p-12 order-1 lg:order-2">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="relative z-10 text-center"
        >
          <div className="bg-white dark:bg-zinc-800 p-8 rounded-3xl shadow-2xl border border-zinc-200 dark:border-zinc-700 max-w-sm">
            <div className="flex justify-center mb-4">
                <div className="p-3 bg-blue-50 dark:bg-blue-900/30 rounded-2xl">
                    <Rocket className="w-8 h-8 text-blue-600" />
                </div>
            </div>
            <h3 className="text-xl font-bold mb-2 text-zinc-900 dark:text-white">Built for Developers</h3>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm">
              "This tool changed how our team ships code. The Kanban board is incredibly smooth."
            </p>
            <div className="mt-4 flex items-center justify-center gap-2">
                <div className="w-6 h-6 rounded-full bg-zinc-300" />
                <span className="text-xs font-semibold">— Bilal, Lead Dev</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
    
  )
  
}




export default Signup