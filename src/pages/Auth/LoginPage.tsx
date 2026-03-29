import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginAPICall } from "../../APIs/authAPIs";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  useEffect(() => {
    if(localStorage.getItem("accessToken")){
      navigate("/profile");
    }
  }, [navigate]);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  loginAPICall(email, password).then((response) => {
    console.log("response", response);
    
      if (response.success) {
       localStorage.setItem("userData",JSON.stringify(response))
        navigate("/profile");
      } else {
        alert("Login failed. Please check your credentials.");
      }})
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] text-white">
{/* <Navbar/> */}
      {/* LOGIN CARD */}
      <div className="w-full max-w-md bg-[#020617] border border-gray-800 rounded-lg p-8">

        {/* TITLE */}
        <h1 className="text-3xl font-semibold mb-2 text-green-400">
          Login
        </h1>

        <p className="text-gray-400 mb-6">
          Access your JavaScript learning dashboard
        </p>

        {/* FORM */}
        <form onSubmit={handleLogin} className="space-y-4">

          {/* EMAIL */}
          <div>
            <label className="block text-sm mb-1 text-gray-300">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-[#0f172a] border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-yellow-400"
            />
          </div>

          {/* PASSWORD */}
          <div>
            <label className="block text-sm mb-1 text-gray-300">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-[#0f172a] border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-yellow-400"
            />
          </div>

          {/* LOGIN BUTTON */}
          <button
            type="submit"
            className="w-full bg-green-400 text-black font-medium py-2 rounded hover:bg-yellow-300 transition"
          >
            Login
          </button>
        </form>

        {/* EXTRA LINKS */}
        <div className="text-sm text-gray-400 mt-6 flex justify-between">
          <span className="cursor-pointer hover:text-yellow-400">
            Forgot password?
          </span>
          <Link to={"/signup"} className="cursor-pointer hover:text-yellow-400">
            Create account
          </Link>
        </div>

      </div>
    </div>
  );
};

export default Login;
