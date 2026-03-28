import { useState } from "react";
import { Navbar } from "../../components/layout/Navbar";
import { Link, useNavigate } from "react-router-dom";
import {  signupAPICall } from "../../APIs/authAPIs";
import { Eye, EyeOff, Loader2, Terminal } from "lucide-react";

// ─── Field-level validation ───────────────────────────────────────────────────

interface FormErrors {
  name?: string;
  email?: string;
  password?: string;
}

function validate(name: string, email: string, password: string): FormErrors {
  const errors: FormErrors = {};

  if (!name.trim()) {
    errors.name = "Full name is required.";
  } else if (name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  if (!email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!password) {
    errors.password = "Password is required.";
  } else if (password.length < 8) {
    errors.password = "Password must be at least 8 characters.";
  }

  return errors;
}

// ─── Component ────────────────────────────────────────────────────────────────

const Signup: React.FC = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [fieldErrors, setFieldErrors] = useState<FormErrors>({});
  const [serverError, setServerError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Clear a specific field error as the user types
  const clearFieldError = (field: keyof FormErrors) => {
    setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    setServerError(null);
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();

    // Client-side validation first
    const errors = validate(name, email, password);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setIsLoading(true);
    setServerError(null);

 const response = await signupAPICall(name,email,password)
 localStorage.setItem("userData",JSON.stringify(response))

setEmail("")
setName("")
setPassword("")
setIsLoading(false);

    // if (error) {
    //   // Map server field errors back to the form if provided
    //   if (error.errors) {
    //     const mapped: FormErrors = {};
    //     if (error.errors.name) mapped.name = error.errors.name[0];
    //     if (error.errors.email) mapped.email = error.errors.email[0];
    //     if (error.errors.password) mapped.password = error.errors.password[0];
    //     setFieldErrors(mapped);
    //   } else {
    //     setServerError(error.message);
    //   }
    //   return;
    // }

    // ✅ Success — store tokens and redirect
    // Replace with your auth store: e.g. dispatch(setCredentials(data))

    navigate("/profile");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a] text-white">
      <Navbar />

      <div className="w-full max-w-md bg-[#020617] border border-gray-800 rounded-xl p-8 shadow-2xl shadow-black/40">

        {/* Title */}
        <div className="flex items-center gap-2 mb-1">
          <Terminal className="w-5 h-5 text-green-400" />
          <h1 className="text-2xl font-bold text-green-400 font-mono">
            Create Account
          </h1>
        </div>
        <p className="text-gray-500 text-sm mb-7">
          Start your learning journey today.
        </p>

        {/* Server-level error banner */}
        {serverError && (
          <div className="mb-4 px-4 py-3 rounded-lg bg-red-950/50 border border-red-800 text-red-400 text-sm">
            {serverError}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSignup} className="space-y-5" noValidate>

          {/* Name */}
          <Field label="Full Name" error={fieldErrors.name}>
            <input
              type="text"
              value={name}
              onChange={(e) => { setName(e.target.value); clearFieldError("name"); }}
              placeholder="Your name"
              autoComplete="name"
              className={inputClass(!!fieldErrors.name)}
            />
          </Field>

          {/* Email */}
          <Field label="Email" error={fieldErrors.email}>
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); clearFieldError("email"); }}
              placeholder="you@example.com"
              autoComplete="email"
              className={inputClass(!!fieldErrors.email)}
            />
          </Field>

          {/* Password */}
          <Field label="Password" error={fieldErrors.password}>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => { setPassword(e.target.value); clearFieldError("password"); }}
                placeholder="Min. 8 characters"
                autoComplete="new-password"
                className={inputClass(!!fieldErrors.password) + " pr-10"}
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword
                  ? <EyeOff className="w-4 h-4" />
                  : <Eye className="w-4 h-4" />
                }
              </button>
            </div>
          </Field>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 disabled:bg-green-900 disabled:text-green-600 disabled:cursor-not-allowed text-black font-semibold py-2.5 rounded-lg transition-colors duration-200"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Creating account…
              </>
            ) : (
              "Sign Up"
            )}
          </button>
        </form>

        {/* Footer */}
        <p className="text-sm text-gray-500 mt-6 text-center">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-green-400 hover:text-green-300 hover:underline transition-colors"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;

// ─── Helpers ──────────────────────────────────────────────────────────────────

function inputClass(hasError: boolean) {
  return [
    "w-full bg-[#0f172a] border rounded-lg px-3 py-2.5 text-sm",
    "placeholder-gray-600 focus:outline-none transition-colors",
    hasError
      ? "border-red-600 focus:border-red-500"
      : "border-gray-700 focus:border-green-400",
  ].join(" ");
}

interface FieldProps {
  label: string;
  error?: string;
  children: React.ReactNode;
}

function Field({ label, error, children }: FieldProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-300 mb-1.5">
        {label}
      </label>
      {children}
      {error && (
        <p className="mt-1.5 text-xs text-red-400">{error}</p>
      )}
    </div>
  );
}