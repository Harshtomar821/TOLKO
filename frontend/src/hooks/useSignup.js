import { useMutation, useQueryClient } from "@tanstack/react-query";
import { signup } from "../lib/api";
import toast from "react-hot-toast";

const useSignUp = () => {
  const queryClient = useQueryClient();

  const {
    mutate: signupMutation,
    isPending,
    error,
  } = useMutation({
    mutationFn: signup,
    onSuccess: () => {
      // Signup ke baad auth user ko refresh karna
      queryClient.invalidateQueries({ queryKey: ["authUser"] });
      toast.success("Signup successful! 🎉");
    },
    onError: (err) => {
      console.error("Signup failed:", err.message || err);
      toast.error(err?.response?.data?.message || "Signup failed. Please try again.");
    },
  });

  return { isPending, error, signupMutation };
};

export default useSignUp;
