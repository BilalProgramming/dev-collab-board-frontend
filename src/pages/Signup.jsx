import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { signup } from "../Services/api"
import { toast } from "react-toastify"
import Loader from "../ReusableComponents/Loader"
import InputField from "../ReusableComponents/InputField"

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
    <div className='min-h-screen flex items-center justify-center bg-gay-50'>
        {loading && <Loader size={6} />}
        <Card className='w-full max-w-md p-8'>
            <h1 className='text-2xl font-bold  mb-6 text-center'>Sign Up</h1>
            <div className="space-y-4">
                
                <InputField  type='text' label='Enter Name' name='name' value={formData.name} onChange={handleChange} />
                <InputField  type='text' label='Enter Email' name='email' value={formData.email} onChange={handleChange} />
                <InputField  type='password' label='Enter Password' name='password' value={formData.password} onChange={handleChange} />

             <Button disabled={loading} onClick={handleSubmit} className={`w-full mt-2 py-5 ${loading ? 'cursor-not-allowed' : 'cursor-pointer'}`}>{loading ? 'Signing up...' : 'Sign Up'}</Button>
             <div className="text-center">
             <span>Already Have An Account? </span>
             <Link to='/login' className="text-sm text-gray-900 hover:underline ">Login</Link>
             </div>
            </div>

        </Card>



        

    </div>
    
  )
  
}




export default Signup