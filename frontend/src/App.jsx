// import { Navigate, Route, Routes } from "react-router-dom";
// import HomePage from "./pages/homePage.jsx";
// import SignUpPage from "./pages/SignUpPage.jsx";
// import LoginPage from "./pages/LoginPage.jsx";
// import NotificationsPage from "./pages/notificationPage.jsx";
// import CallPage from "./pages/CallPage.jsx";
// import ChatPage from "./pages/chatPage.jsx";
// import OnboardingPage from "./pages/OnboardingPage.jsx";

// import { Toaster } from "react-hot-toast";
// import useAuthUser from "./hooks/userAuthhook.js";
// import Layout from "./components/Layout.jsx";
// import { useThemeStore } from "./store/useThemeSelector";
// import PageLoader from "./components/PageLoader.jsx";

// const App = () => {
//   const { isLoading, authUser } = useAuthUser();
//   const { theme } = useThemeStore();

//   // FIX: PageLoader ko sirf initial load par dikhane ke liye condition update ki hai.
//   // Ab yeh loader tabhi dikhega jab app start ho rahi ho aur user ka status check ho raha ho.
//   // Logout ke time par yeh trigger nahi hoga, aur aapka button wala loader aaram se kaam karega.
//   if (isLoading && !authUser) return <PageLoader />;

//   return (
//     <div className="h-screen" data-theme={theme}>
//       <Routes>
//         {/* Home Route */}
//         <Route
//           path="/home"
//           element={
//             authUser?.isonboarded ? (
//               <Layout showSidebar={true}>
//                 <HomePage />
//               </Layout>
//             ) : !authUser ? (
//               <Navigate to="/login" replace />
//             ) : (
//               <Navigate to="/onboarding" replace />
//             )
//           }
//         />

//         {/* Signup Route */}
//         <Route
//           path="/signup"
//           element={
//             !authUser ? (
//               <SignUpPage />
//             ) : authUser.isonboarded ? (
//               <Navigate to="/home" replace />
//             ) : (
//               <Navigate to="/onboarding" replace />
//             )
//           }
//         />

//         {/* Login Route */}
//         <Route
//           path="/login"
//           element={
//             !authUser ? (
//               <LoginPage />
//             ) : authUser.isonboarded ? (
//               <Navigate to="/home" replace />
//             ) : (
//               <Navigate to="/onboarding" replace />
//             )
//           }
//         />

//         {/* Notifications */}
//         <Route
//           path="/notifications"
//           element={
//             authUser?.isonboarded ? (
//               <Layout showSidebar={true}>
//                 <NotificationsPage />
//               </Layout>
//             ) : !authUser ? (
//               <Navigate to="/login" replace />
//             ) : (
//               <Navigate to="/onboarding" replace />
//             )
//           }
//         />

//         {/* Call Page */}
//         <Route
//           path="/call/:id"
//           element={
//             authUser?.isonboarded ? (
//               <CallPage />
//             ) : !authUser ? (
//               <Navigate to="/login" replace />
//             ) : (
//               <Navigate to="/onboarding" replace />
//             )
//           }
//         />

//         {/* Chat Page */}
//         <Route
//           path="/chat/:id"
//           element={
//             authUser?.isonboarded ? (
//               <Layout showSidebar={false}>
//                 <ChatPage />
//               </Layout>
//             ) : !authUser ? (
//               <Navigate to="/login" replace />
//             ) : (
//               <Navigate to="/onboarding" replace />
//             )
//           }
//         />

//         {/* Onboarding */}
//         <Route
//           path="/onboarding"
//           element={
//             authUser && !authUser.isonboarded ? (
//               <OnboardingPage />
//             ) : !authUser ? (
//               <Navigate to="/login" replace />
//             ) : (
//               <Navigate to="/home" replace />
//             )
//           }
//         />

//         {/* Catch-all redirect */}
//         <Route path="*" element={<Navigate to="/home" replace />} />
//       </Routes>

//       <Toaster />
//     </div>
//   );
// };

// export default App;



import { Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./pages/homePage.jsx";
import SignUpPage from "./pages/SignUpPage.jsx";
import LoginPage from "./pages/loginPage.jsx";
import NotificationsPage from "./pages/notificationPage.jsx";
import CallPage from "./pages/callPage.jsx";
import ChatPage from "./pages/chatPage.jsx";
import OnboardingPage from "./pages/onboardingPage.jsx";

import { Toaster } from "react-hot-toast";
import useAuthUser from "./hooks/userAuthhook.js";
import Layout from "./components/Layout.jsx";
import { useThemeStore } from "./store/useThemeSelector";
import PageLoader from "./components/PageLoader.jsx";
import FriendsPage from "./pages/FriendsPage.jsx";

const App = () => {
	const { isLoading, authUser } = useAuthUser(); // ynha hook se sedha authuser import kar liya h 
	const { theme } = useThemeStore();

	if (isLoading && !authUser) return <PageLoader />;

	return (
		<div className="h-screen" data-theme={theme}>
			<Routes>
			    {/* agar user authenticated h or onboarded bhi tabhi home pr bhejo agar auth nhi h to login agar onboard nhi h to onboarding pr bhej do */}
				<Route
					path="/home"
					element={
						authUser?.isonboarded ? (
							<Layout showSidebar={true}>
								<HomePage />
							</Layout>
						) : !authUser ? (
							<Navigate to="/login" replace />
						) : (
							<Navigate to="/onboarding" replace />
						)
					}
				/>


				{/* isme bhi same hi h  agar user authenticated h or onboarded bhi tabhi notification pr bhejo agar auth nhi h to login agar onboard nhi h to onboarding pr bhej do */}
				<Route
					path="/notifications"
					element={
						authUser?.isonboarded ? (
							<Layout showSidebar={true}>
								<NotificationsPage />
							</Layout>
						) : !authUser ? (
							<Navigate to="/login" replace />
						) : (
							<Navigate to="/onboarding" replace />
						)
					}
				/>


				{/* isme bhi bo hi same h call ke liye or chat ke liye same hi h  */}
				<Route
					path="/call/:id"
					element={
						authUser?.isonboarded ? <CallPage /> : <Navigate to="/onboarding" replace />
					}
				/>
				<Route
					path="/chat/:id"
					element={
						authUser?.isonboarded ? (
							<Layout showSidebar={false}>
								<ChatPage />
							</Layout>
						) : (
							<Navigate to="/onboarding" replace />
						)
					}
				/>

			
				<Route
					path="/onboarding"
					element={authUser ? <OnboardingPage /> : <Navigate to="/login" replace />}
				/>


       
      {/* Friends Page */}
<Route
    path="/friends"
    element={
        authUser?.isonboarded ? (
            <Layout showSidebar={true}>
                <FriendsPage />
            </Layout>
        ) : !authUser ? (
            <Navigate to="/login" replace />
        ) : (
            <Navigate to="/onboarding" replace />
        )
    }
/>

				{/* Login/Signup Routes */}
				<Route
					path="/signup"
					element={!authUser ? <SignUpPage /> : <Navigate to="/home" replace />}
				/>

				<Route
					path="/login"
					element={!authUser ? <LoginPage /> : <Navigate to="/home" replace />}
				/>

				{/* Default Route */}
				<Route path="*" element={<Navigate to="/home" replace />} />
			</Routes>
			<Toaster />
		</div>
	);
};

export default App;