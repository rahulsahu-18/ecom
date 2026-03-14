import { useNavigate } from 'react-router-dom';
import logo from '../assets/logo.png'
import google from '../assets/google.jpg'
import { useContext, useState } from 'react';
import axios from 'axios';
import { AuthDataContext } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { signInWithPopup } from 'firebase/auth';
import { auth, provider } from '../utils/firebase';

function Register() {
    const navigate = useNavigate();
    const context = useContext(AuthDataContext)
    const serverUrl = context?.serverUrl
    const[name,setName] = useState<string>('');
    const[email,setEmail] = useState<string>('');
    const[password,setpassword] = useState<string>('');

  const handleSignup = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  try {
    const result = await axios.post(
      serverUrl + "user/register",
      { name, email, password },
      { withCredentials: true }
    );
    
    toast.success(result.data.message);
     navigate('/')
  } catch (error) {
    toast.error("Something went wrong ❌");
    console.error(error);
  }
};

const googleSignup = async () => {
 try {
   const response = await signInWithPopup(auth,provider);
   let user = response.user
   let name = user.displayName
   let email = user.email

   await axios.post(serverUrl + 'user/google',{name,email},{withCredentials:true})
   toast.success('google auth success')
    navigate('/')
 } catch (error) {
  console.log(error)
  toast.error('google auth fail')
 }
}
  return (
   <div className="w-[100vw] h-[100vh] bg-gradient-to-l from-[#141414] to-[#0c2025] text-white flex flex-col items-center justify-start">
  
  <div
    className="w-[100%] h-[80px] flex items-center justify-start px-[30px] gap-[10px] cursor-pointer"
    onClick={() => navigate("/")}
  >
    <img className="w-[40px]" src={logo} alt="" />
    <h1 className="text-[22px] font-sans">OneCart</h1>
  </div>

  <div className="w-[100%] h-[100px] flex items-center justify-center flex-col gap-[10px]">
    <span className="text-[25px] font-semibold">Registration Page</span>
    <span className="text-[16px]">
      Welcome to OneCart, Place your order
    </span>
  </div>

  <div className="max-w-[600px] w-[90%] h-[500px] bg-[#00000025] border-[1px] border-[#96969635] backdrop-blur-2xl rounded-lg shadow-lg flex items-center justify-center">
   <form
  action=""
  onSubmit={handleSignup}
  className="w-[90%] h-[90%] flex flex-col items-center justify-start gap-[20px]"
>
  <div onClick={googleSignup} className="w-[90%] h-[50px] bg-[#42656cae] rounded-lg flex items-center justify-center gap-[10px] py-[20px] cursor-pointer">
    <img src={google} alt="" className="w-[20px]" />
    Registration with Google
  </div>

  <div className="w-[100%] h-[20px] flex items-center justify-center gap-[10px]">
    <div className="w-[40%] h-[1px] bg-[#96969635]"></div>
    OR
    <div className="w-[40%] h-[1px] bg-[#96969635]"></div>
  </div>

  <div className="w-[90%] h-[400px] flex flex-col items-center justify-center gap-[15px]">
   <input
  type="text"
  value={name}
  onChange={(e)=>setName(e.target.value)}
  className="w-[100%] h-[50px] border-[2px] border-[#96969635] backdrop-blur-sm rounded-lg shadow-lg bg-transparent placeholder-[#ffffffc7] px-[20px] font-semibold"
  placeholder="UserName"
  required
/>

<input
  type="text"
  value={email}
  onChange={(e)=>setEmail(e.target.value)}
  className="w-[100%] h-[50px] border-[2px] border-[#96969635] backdrop-blur-sm rounded-lg shadow-lg bg-transparent placeholder-[#ffffffc7] px-[20px] font-semibold"
  placeholder="Email"
  required
/>

<input
  type="password"
  value={password}
  onChange={(e)=>setpassword(e.target.value)}
  className="w-[100%] h-[50px] border-[2px] border-[#96969635] backdrop-blur-sm rounded-lg shadow-lg bg-transparent placeholder-[#ffffffc7] px-[20px] font-semibold"
  placeholder="Password"
  required
/>

<button className="w-[100%] h-[50px] bg-[#6060f5] rounded-lg flex items-center justify-center mt-[20px] text-[17px] font-semibold">
  Create Account
</button>

<p className="flex gap-[10px]">
  You have an account?
  <span className="text-[#5555f6cf] text-[17px] font-semibold cursor-pointer" onClick={()=>navigate('/login')}>
    Login
  </span>
</p>
  </div>
</form>
  </div>

</div>
  );
}

export default Register;
