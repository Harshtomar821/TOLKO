import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import useAuthUser from "../hooks/userAuthhook";
import PageLoader from "./PageLoader"; // optional

const Layout = ({ children, showSidebar = false }) => {
  const { authUser, isLoading } = useAuthUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading) {
      if (!authUser) navigate("/login"); // If logged out
      else if (!authUser.isonboarded) navigate("/onboarding"); // If not onboarded
    }
  }, [authUser, isLoading, navigate]);

  if (isLoading) return <PageLoader />; // optional spinner

  return (
    <div className="min-h-screen flex">
      {showSidebar && <Sidebar />}
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-4">{children}</main>
      </div>
    </div>
  );
};

export default Layout;
