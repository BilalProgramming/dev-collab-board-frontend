import { Card } from "@/components/ui/card"
import InputField from "../ReusableComponents/InputField"
import { Button } from "@/components/ui/button"
import { Link } from "react-router-dom"
import { toast } from "react-toastify"
import Loader from "../ReusableComponents/Loader"
import { useState } from "react"
import { login } from "../Services/api"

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
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
        {loading && <Loader size={6} />}
        <Card className='w-full max-w-md p-8'>
            <h1 className='text-2xl font-bold  text-center'>Welcome</h1>
            <p className="text-muted-foreground text-center">
                Login to your account to continue. If you don't have an account, please sign up first.
            </p>
            <div className="space-y-4">
                <InputField type='text' label='Enter Email' name='email' value={formData.email} onChange={handleChange} />
                <InputField type='password' label='Enter Password' name='password' value={formData.password} onChange={handleChange} />

                <Button disabled={loading} onClick={handleLogin} className={`w-full mt-2 py-5 ${loading? 'cursor-not-allowed':'cursor-pointer'}`}>{loading ? 'Logging in...' : 'Login'}</Button>
                <div className="text-center">
             <span>Don't have an account?</span>
                <Link to='/signup' className="text-sm text-gray-900 hover:underline ">  Sign Up</Link> 
                </div>

            </div>

        </Card>

    </div>
  )
}

export default Login