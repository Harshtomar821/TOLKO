import React from "react";
import { ShipWheel } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
import useSignup from "../hooks/useSignup";

function SignupPage() {
  const [signupData, setSignupData] = React.useState({
    username: "",
    email: "",
    password: "",
  });

  const { isPending, error, signupMutation } = useSignup(); // ✅ fixed destructure
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    signupMutation(signupData, {
      onSuccess: () => {
        toast.success("Signup successful! 🎉");
        navigate("/"); // ✅ signup ke turant baad home page
      },
      onError: (err) => {
        toast.error(err.response?.data?.message || "Signup failed!");
      },
    });
  };

  return (
    <div
      className="h-screen flex items-center justify-center p-4 sm:p-6 md:p-8"
      data-theme="forest"
    >
      <div className="border border-primary/25 flex flex-col lg:flex-row w-full max-w-5xl mx-auto bg-base-100 rounded-xl shadow-lg overflow-visible">
        {/* LEFT SIDE FORM */}
        <div className="w-full lg:w-1/2 p-4 sm:p-8 flex flex-col items-center justify-center">
          <div className="mb-4 flex items-center justify-center gap-2">
            <ShipWheel className="flex-shrink-0" color="green" size={48} />
            <span className="text-3xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
              STREAMIFY
            </span>
          </div>

          <div className="w-full max-w-md">
            <form onSubmit={handleSignup} className="space-y-4">
              <h2 className="text-xl font-semibold text-center">
                Create an account
              </h2>

              {/* USERNAME */}
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text">Full Name</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter your name"
                  className="input input-bordered w-full"
                  value={signupData.username}
                  onChange={(e) =>
                    setSignupData({ ...signupData, username: e.target.value })
                  }
                  required
                />
              </div>

              {/* EMAIL */}
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text">Email</span>
                </label>
                <input
                  type="email"
                  placeholder="john@gmail.com"
                  className="input input-bordered w-full"
                  value={signupData.email}
                  onChange={(e) =>
                    setSignupData({ ...signupData, email: e.target.value })
                  }
                  required
                />
              </div>

              {/* PASSWORD */}
              <div className="form-control w-full">
                <label className="label">
                  <span className="label-text">Password</span>
                </label>
                <input
                  type="password"
                  placeholder="********"
                  className="input input-bordered w-full"
                  value={signupData.password}
                  onChange={(e) =>
                    setSignupData({ ...signupData, password: e.target.value })
                  }
                  required
                />
                <p className="text-xs opacity-70 mt-1">
                  Password must be at least 6 characters long
                </p>
              </div>

              {/* TERMS */}
              <div className="form-control">
                <label className="label cursor-pointer justify-start gap-2">
                  <input
                    type="checkbox"
                    className="checkbox checkbox-sm"
                    required
                  />
                  <span className="text-xs leading-tight">
                    I agree to the{" "}
                    <span className="text-primary hover:underline">
                      terms of service
                    </span>{" "}
                    and{" "}
                    <span className="text-primary hover:underline">
                      privacy policy
                    </span>
                  </span>
                </label>
              </div>

              {/* SUBMIT */}
              <div className="form-control mt-4">
                <button type="submit" className="btn btn-primary w-full">
                  {isPending ? (
                    <>
                      <span className="loading loading-spinner loading-xs"></span>
                      Loading...
                    </>
                  ) : (
                    "Create Account"
                  )}
                </button>
                {error && (
                  <p className="text-red-500 text-sm mt-2">
                    {error.response?.data?.message || error.message}
                  </p>
                )}
              </div>

              <div className="text-center mt-4">
                <p className="text-sm">
                  Already have an account?{" "}
                  <Link to="/login" className="text-primary hover:underline">
                    Sign in
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>

        {/* RIGHT SIDE IMAGE */}
        <div className="flex w-full lg:w-1/2 bg-primary/10 items-center justify-center p-4">
          <div className="max-w-md p-8">
            <img
              src="/video-call.png"
              alt="Illustration"
              className="w-full h-auto object-contain max-w-full"
            />
            <div className="text-center space-y-3 mt-6">
              <h2 className="text-xl font-semibold">
                Connect with language partners worldwide
              </h2>
              <p className="opacity-70">
                Practice conversations, make friends, and improve your language
                skills together
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignupPage;
