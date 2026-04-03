import { Card } from "@/components/ui/card"
import InputField from "../ReusableComponents/InputField"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"; // shadcn label
import { Input } from "@/components/ui/input"; // shadcn input
import { Link } from "react-router-dom"
import { toast } from "react-toastify"
import Loader from "../ReusableComponents/Loader"
import { useState } from "react"
import { login } from "../Services/api"
import { motion } from "framer-motion"

const Login = () => {
  const[loading,setLoading]=useState(false)
  const [formData,setFormData]=useState(
    {email:'',password:''}
  )
  const handleChange=(e)=>{
    const {name,value}=e.target
    setFormData((prev)=>({...prev,[name]:value}))

  }
  const handleLogin=async()=>{
    if(!formData.email || !formData.password){
      toast.error('Please fill all the fields')
      return
    }
    try{

      setLoading(true)
      const result=await login(formData)
      if(result?.status=='200'){
        toast.success(result?.data?.msg || 'Login successful')
        setFormData({email:'',password:''})
        //navigate to dashboard
      }

    }catch(error){
      toast.error(error?.response?.data?.message || 'Login failed')
    }finally{
      setLoading(false)
    }
  }
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-zinc-950">
      
      {/* LEFT SIDE: Branding & Visual */}
      <div className="hidden lg:flex relative bg-zinc-900 items-center justify-center p-12 overflow-hidden">
        {/* Subtle Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-transparent to-purple-600/20" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 max-w-md text-center"
        >
          <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600 text-white font-bold text-xl shadow-lg shadow-blue-500/20">
            D
          </div>
          <h2 className="text-3xl font-bold text-white tracking-tight">
            Streamline your workflow with DevCollab.
          </h2>
          <p className="mt-4 text-zinc-400 leading-relaxed">
            The most advanced Kanban-style task manager for modern engineering teams.
          </p>
        </motion.div>
      </div>

      {/* RIGHT SIDE: Auth Form */}
      <div className="flex items-center justify-center p-6 sm:p-12 bg-white dark:bg-zinc-950">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-[350px] space-y-6"
        >
          <div className="space-y-2 text-center lg:text-left">
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
              Welcome back
            </h1>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              Enter your credentials to access your board
            </p>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input 
              name="email"
              value={formData.email}
              onChange={handleChange}
                id="email" 
                placeholder="name@example.com" 
                className="h-11 focus-visible:ring-blue-500 transition-all" 
              />
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <a href="#" className="text-xs text-blue-600 hover:underline">Forgot?</a>
              </div>
              <Input 
              name="password"
              value={formData.password}
              onChange={handleChange}
                id="password" 
                type="password" 
                className="h-11 focus-visible:ring-blue-500 transition-all" 
              />
            </div>

            <Button 
            onClick={handleLogin}
              className="w-full h-11 bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 transition-all active:scale-[0.98]"
              disabled={loading}
            >
              {loading ? "Authenticating..." : "Sign In"}
            </Button>
          </div>

          <div className="text-center text-sm text-zinc-500">
            New here?{" "}
            <Link to="/signup" className="font-semibold text-zinc-900 dark:text-zinc-100 hover:underline">
              Create an account
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default Login