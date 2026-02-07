import { useState, } from "react";
import { Navbar } from "../../components/layout/Navbar";

const Signup: React.FC = () => {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleSignup = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const userData = {
      name,
      email,
      password,
    };

    console.log("Signup Data:", userData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] text-white">
      <Navbar/>
      {/* SIGNUP CARD */}
      <div className="w-full max-w-md bg-[#020617] border border-gray-800 rounded-lg p-8">

        {/* TITLE */}
        <h1 className="text-3xl font-semibold mb-2 text-green-400">
          Create Account
        </h1>

        <p className="text-gray-400 mb-6">
          Start your JavaScript learning journey
        </p>

        {/* FORM */}
        <form onSubmit={handleSignup} className="space-y-4">

          {/* NAME */}
          <div>
            <label className="block text-sm mb-1 text-gray-300">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Zulqarnain"
              className="w-full bg-[#0f172a] border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-green-400"
            />
          </div>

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
              className="w-full bg-[#0f172a] border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-green-400"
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
              className="w-full bg-[#0f172a] border border-gray-700 rounded px-3 py-2 focus:outline-none focus:border-green-400"
            />
          </div>

          {/* SIGNUP BUTTON */}
          <button
            type="submit"
            className="w-full bg-green-500 text-black font-medium py-2 rounded hover:bg-green-400 transition"
          >
            Sign Up
          </button>
        </form>

        {/* FOOTER LINK */}
        <div className="text-sm text-gray-400 mt-6 text-center">
          Already have an account?{" "}
          <span className="text-green-400 cursor-pointer hover:underline">
            Login
          </span>
        </div>

      </div>
    </div>
  );
};

export default Signup;
