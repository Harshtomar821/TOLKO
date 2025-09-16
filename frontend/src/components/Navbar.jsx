// import { Link, useLocation } from "react-router-dom"; 
// // React Router ke hooks aur Link component

// import useAuthUser from "../hooks/userAuthhook"; 
// // custom hook jo authUser data fetch karega

// import { Bell, LogOut, ShipWheel } from "lucide-react"; 
// // Icons import kiye

// import ThemeSelector from "./ThemeSelector"; 
// // Theme change component

// import useLogout from "../hooks/useLogout"; 
// // Logout mutation hook

// const Navbar = () => {
//   const { authUser, isLoading } = useAuthUser(); 
//   // authUser data aur loading state

//   const location = useLocation(); 
//   // current path

//   const isChatPage = location.pathname?.startsWith("/chat"); 
//   // Chat page detection

//   const { logoutMutation } = useLogout(); 
//   // Logout function

//   if (isLoading || !authUser) return null; 
//   // Agar user data load nahi hua to navbar render nahi hoga

//   return (
//     <nav className="bg-base-200 border-b border-base-300 sticky top-0 z-30 h-16 flex items-center">
//       <div className="container mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between w-full">
//           {/* Logo - Chat page me show */}
//           {isChatPage && (
//             <Link to="/home" className="flex items-center gap-2.5">
//               <ShipWheel className="size-9 text-primary" />
//               <span className="text-2xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
//                 Streamify
//               </span>
//             </Link>
//           )}

//           {/* Right Side Buttons */}
//           <div className="flex items-center gap-3 sm:gap-4 ml-auto">
//             {/* Notifications */}
//             <Link to="/notifications">
//               <button className="btn btn-ghost btn-circle">
//                 <Bell className="h-6 w-6 text-base-content opacity-70" />
//               </button>
//             </Link>

//             {/* Theme Selector */}
//             <ThemeSelector />

//             {/* Avatar */}
//             {authUser?.profilePic && (
//               <div className="avatar">
//                 <div className="w-9 rounded-full">
//                   <img src={authUser.profilePic} alt="User Avatar" />
//                 </div>
//               </div>
//             )}

//             {/* Logout */}
//             <button className="btn btn-ghost btn-circle" onClick={logoutMutation}>
//               <LogOut className="h-6 w-6 text-base-content opacity-70" />
//             </button>
//           </div>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar; 
// // Navbar export kiya taaki Layout me use ho sake


// src/components/Navbar.jsx

// src/components/Navbar.jsx

import { Link, useLocation, useNavigate } from "react-router-dom";
import useAuthUser from "../hooks/userAuthhook";
import { Bell, LogOut, ShipWheel } from "lucide-react";
import ThemeSelector from "./ThemeSelector";
import useLogout from "../hooks/useLogout";

const Navbar = () => {
	const { authUser, isLoading } = useAuthUser();
	const location = useLocation();
	const isChatPage = location.pathname?.startsWith("/chat");
	const { logoutMutation } = useLogout();
	const navigate = useNavigate();
     // agar logout success hota h to login page pr udel do
	const handleLogout = () => {
		logoutMutation(undefined, {
			onSuccess: () => {
				navigate("/login");
			},
		});
	};

	if (isLoading || !authUser) return null;

	return (
		<nav className="bg-base-200 border-b border-base-300 sticky top-0 z-30 h-16 flex items-center">
			<div className="container mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex items-center justify-between w-full">
					{isChatPage && (
						<Link to="/home" className="flex items-center gap-2.5">
							<ShipWheel className="size-9 text-primary" />
							<span className="text-2xl font-bold font-mono bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary tracking-wider">
								Streamify
							</span>
						</Link>
					)}

					<div className="flex items-center gap-3 sm:gap-4 ml-auto">
						<Link to="/notifications">
							<button className="btn btn-ghost btn-circle">
								<Bell className="h-6 w-6 text-base-content opacity-70" />
							</button>
						</Link>

						<ThemeSelector />

						{/* === BADLAAV YAHAN KIYA GAYA HAI START === */}
						{authUser?.profilePic && (
							<Link to="/onboarding" className="cursor-pointer" title="Update Profile">
								<div className="avatar">
									<div className="w-9 rounded-full hover:ring-2 hover:ring-primary hover:ring-offset-base-100 hover:ring-offset-2 transition-all">
										<img src={authUser.profilePic} alt="User Avatar" />
									</div>
								</div>
							</Link>
						)}
						{/* === BADLAAV YAHAN KIYA GAYA HAI END === */}

						<button className="btn btn-ghost btn-circle" onClick={handleLogout} title="Logout">
							<LogOut className="h-6 w-6 text-base-content opacity-70" />
						</button>
					</div>
				</div>
			</div>
		</nav>
	);
};

export default Navbar;