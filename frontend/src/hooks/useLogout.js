// import { useMutation, useQueryClient } from "@tanstack/react-query";
// import { logout } from "../lib/api";

// const useLogout = () => {
//   const queryClient = useQueryClient();

//   const {
//     mutate: logoutMutation,
//     isPending,
//     error,
//   } = useMutation({
//     mutationFn: logout,
//     onSuccess: () => queryClient.invalidateQueries({ queryKey: ["authUser"] }),
//   });

//   return { logoutMutation, isPending, error };
// };
// export default useLogout;




// src/hooks/useLogout.js

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { logout } from "../lib/api";
import toast from "react-hot-toast"; // toast ko import karein

const useLogout = () => {
	const queryClient = useQueryClient();

	const {
		mutate: logoutMutation,
		isPending,
		error,
	} = useMutation({
		mutationFn: logout,

		// === BADLAAV START ===
		onSuccess: () => {
			// invalidateQueries ki jagah clear() ka use karein.
			// Yeh logout par sabhi queries aur data ko cache se हटा dega.
			queryClient.clear();
			toast.success("Logged out successfully!");
		},
		onError: (error) => {
			// Error ke liye bhi toast message add karein
			toast.error(error.response?.data?.error || "Logout failed");
		},
		// === BADLAAV END ===
	});

	return { logoutMutation, isPending, error };
};
export default useLogout;