import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getOutgoingFriendReqs,
  getRecommendedUsers,
  getUserFriends,
  sendFriendRequest,
  logout,
} from "../lib/api";

import {
  CheckCircleIcon,
  MapPinIcon,
  UserPlusIcon,
  UsersIcon,
  LogOutIcon,
} from "lucide-react";
import { capitalize } from "../lib/utils";
import FriendCard, { getLanguageFlag } from "../components/FriendCard";
import NoFriendsFound from "../components/NoFriendsFound";
  // ynha tk apan ne sare imports le liye h lagbag sare imports h ynha pr 
const HomePage = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [outgoingRequestsIds, setOutgoingRequestsIds] = useState(new Set()); // set ka mtlab unique values hi rakhega ye 

  // Friends

  const { data: friends = [], isLoading: loadingFriends } = useQuery({
    queryKey: ["friends"],
    queryFn: getUserFriends,
  });

  // Recommended Users
  const { data: recommendedUsers = [], isLoading: loadingUsers } = useQuery({
    queryKey: ["users"],
    queryFn: getRecommendedUsers,
  });

  // Outgoing friend requests
  const { data: outgoingFriendReqs = [] } = useQuery({
    queryKey: ["outgoingFriendReqs"],
    queryFn: getOutgoingFriendReqs,
  });

  // Send Friend Request

  // ynha basicallly apan friend ko request bhej rhe h or data ko store kar rhe h cache m 
  const { mutate: sendRequestMutation, isPending: isSendingRequest } = useMutation({
    mutationFn: sendFriendRequest,
    onSuccess: () => {
      toast.success("Friend request sent!");
      queryClient.invalidateQueries({ queryKey: ["outgoingFriendReqs"] });
    }, // jaise hi request jaegi ye data ko update kar lega 
    onError: (error) => {
      toast.error(error.response?.data?.error || "Failed to send request");
    },
  });

  // Logout Mutation ynha apan ne cache se saara data clear kar diya h or navigate kar diya h login page pr
  const { mutate: logoutMutation, isPending: isLoggingOut } = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.clear();
      navigate("/login");
      toast.success("Logged out successfully!");
    },
    onError: (error) => {
      toast.error(error.message || "Logout failed, please try again.");
    },
  });

  // jaise hi outgoingrequest change hui matlab query ne change ki to useeffect call ho jaega 
  useEffect(() => {
    const outgoingIds = new Set(outgoingFriendReqs.map((req) => req.recipient?._id));
    setOutgoingRequestsIds(outgoingIds);
  }, [outgoingFriendReqs]);
  



  return (
    <div className="p-4 sm:p-6 lg:p-8 min-h-screen bg-base-200">
      <div className="container mx-auto space-y-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Your Friends</h2>
          <div className="flex gap-2">
            <Link to="/notifications" className="btn btn-outline btn-sm">
              <UsersIcon className="mr-2 size-4" />
              Friend Requests
            </Link>
            <button
              className="btn btn-outline btn-sm"
              onClick={() => logoutMutation()}
              disabled={isLoggingOut}
            >
              {isLoggingOut ? (
                <span className="loading loading-spinner loading-xs" />
              ) : (
                <LogOutIcon className="mr-2 size-4" />
              )}
              Logout
            </button>
          </div>
        </div>

        {/* Friends List */}
        {/* agar friend array length zero h to usme no friends componenet ko call kar liya h 
          */}
        {loadingFriends ? (
          <div className="flex justify-center py-12">
            <span className="loading loading-spinner loading-lg" />
          </div>
        ) : friends.length === 0 ? (  
          <NoFriendsFound />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {friends.map((friend) => (  
              //  ynha apan ne basically jitne bhi frnd arrya m dost h sabko nikala h 
              <FriendCard key={friend._id} friend={friend} />
            ))}
          </div>
        )}

        {/* Recommended Users */}
        <section>
          <div className="mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Meet New Learners</h2>
            <p className="opacity-70">Discover perfect language exchange partners based on your profile</p>
          </div>

          {loadingUsers ? (
            <div className="flex justify-center py-12">
              <span className="loading loading-spinner loading-lg" />
            </div>
          ) : recommendedUsers.length === 0 ? (
            <div className="card bg-base-200 p-6 text-center">
              <h3 className="font-semibold text-lg mb-2">No recommendations available</h3>
              <p className="text-base-content opacity-70">Check back later for new language partners!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* ynha se recommended users agar set mai phle se exist karti h to true hogi mhi to false ho agar exist nhi karta h tabhi request bhej skte h */}
              {recommendedUsers.map((user) => {
                const hasRequestBeenSent = outgoingRequestsIds.has(user._id);
                return (
                  <div
                    key={user._id}
                    className="card bg-base-200 hover:shadow-lg transition-all duration-300 flex flex-col"
                  >
                    <div className="card-body p-5 space-y-4 flex-grow">


                      {/* USER ki basic information  */}
                      <div className="flex items-center gap-3">
                        <div className="avatar">
                          <div className="w-16 rounded-full">
                            <img src={user.profilePic} alt={user.username || user.fullName || "User"} />
                          </div>
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{user.username  || "Unknown User"}</h3>
                          {user.location && (
                            <div className="flex items-center text-xs opacity-70 mt-1">
                              <MapPinIcon className="size-3 mr-1" /> {user.location}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* BIO */}
                      {user.bio && <p className="text-sm opacity-80 mt-2 text-balance">{user.bio}</p>}

                      {/* LANGUAGES */}
                      <div className="mt-4 pt-4 border-t border-base-content/10 space-y-2">
                        {user.nativelang && (
                          <div className="flex items-center justify-between text-sm">
                            <span className="font-semibold opacity-70">Native:</span>
                            <span className="flex items-center gap-2 font-medium">
                              {getLanguageFlag(user.nativelang)}
                              {capitalize(user.nativelang)}
                            </span>
                          </div>
                        )}
                        {user.learninglang && (
                          <div className="flex items-center justify-between text-sm">
                            <span className="font-semibold opacity-70">Learning:</span>
                            <span className="flex items-center gap-2 font-medium">
                              {getLanguageFlag(user.learninglang)}
                              {capitalize(user.learninglang)}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* ACTION BUTTON */}
                    <div className="card-actions p-5 pt-0">

                      {/* agar request phle se bhej rakhi h to button disable ho jaega or button pr aane lagega ki (ruquest has been sent)  */}
                      <button
                        className={`btn w-full ${hasRequestBeenSent ? "btn-disabled" : "btn-primary"}`}
                        onClick={() => sendRequestMutation(user._id)}
                        disabled={hasRequestBeenSent || isSendingRequest}
                      >
                        {hasRequestBeenSent ? (
                          <>
                            <CheckCircleIcon className="size-4 mr-2" /> Request Sent
                          </>
                        ) : (
                          <>
                            <UserPlusIcon className="size-4 mr-2" /> Send Friend Request
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default HomePage;
