import { useMutation, useQueryClient } from "@tanstack/react-query";
// React Query hooks import kiye

import { login } from "../lib/api";
// Backend login function import kiya

import toast from "react-hot-toast";
// Toast notifications ke liye

import { useNavigate } from "react-router-dom";
// Navigation ke liye

const useLogin = () => {
  const queryClient = useQueryClient();
  // React Query cache update karne ke liye

  const navigate = useNavigate();
  // Page navigate karne ke liye

  const { mutate: loginMutation, isPending, error } = useMutation({
    mutationFn: login,
    // Login backend function call karega
    onSuccess: (data) => {
      toast.success("Login successful!");
      // Login success toast

      queryClient.setQueryData(["authUser"], data);
      // Auth user cache me turant update

      if (data.isOnboarded) {
        navigate("/home", { replace: true });
        // Agar onboarded hai to HomePage
      } else {
        navigate("/onboarding", { replace: true });
        // Agar onboarded nahi hai to OnboardingPage
      }
    },
    onError: (err) => {
      toast.error(err.response?.data?.message || "Login failed");
      console.error("Login failed:", err.message || err);
      // Error toast aur console log
    },
  });

  return { error, isPending, loginMutation };
};

export default useLogin;


// is hook se ham saara login data or chache m data dalna or lene ka kaam karte h 