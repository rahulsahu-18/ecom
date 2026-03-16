import { useNavigate } from "react-router-dom"
import logo from "../assets/logo.png"
import { useContext, useState } from "react"
import axios from "axios"
import { toast } from "react-toastify"
import { AuthDataContext } from "../context/AuthContext"

function Login() {
  const navigate = useNavigate()
  const context = useContext(AuthDataContext)
  const serverUrl = context?.serverUrl

  const [email, setEmail] = useState<string>("")
  const [password, setPassword] = useState<string>("")

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    try {
      await axios.post(
        serverUrl + "admin/login",
        { email, password },
        { withCredentials: true }
      )
      toast.success("admin Login successful 🚀")
      navigate("/")
    } catch (error) {
      toast.error("Something went wrong ❌")
      console.error(error)
    }
  }

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-[#141414] to-[#0c2025] flex flex-col items-center">

      {/* Navbar */}
      <div
        className="w-full h-[70px] flex items-center px-8 gap-3 cursor-pointer"
        onClick={() => navigate("/")}
      >
        <img className="w-[38px]" src={logo} alt="logo" />
        <h1 className="text-xl font-semibold text-white">OneCart</h1>
      </div>

      {/* Login Card */}
      <div className="flex flex-1 items-center justify-center w-full px-4">

        <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-8">

          {/* Heading */}
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-white">Admin Login</h2>
            <p className="text-gray-300 text-sm mt-1">
              Welcome back to OneCart
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleLogin} className="flex flex-col gap-5">

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              required
              className="w-full h-[48px] px-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:border-blue-500"
            />

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              className="w-full h-[48px] px-4 rounded-lg bg-white/10 border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:border-blue-500"
            />

            <button
              type="submit"
              className="w-full h-[48px] bg-blue-600 hover:bg-blue-700 transition rounded-lg font-semibold text-white"
            >
              Login to your account
            </button>

          </form>

        </div>

      </div>

    </div>
  )
}

export default Login