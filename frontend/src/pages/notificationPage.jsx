import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { acceptFriendRequest, getFriendRequests } from "../lib/api";
import { BellIcon, ClockIcon, MessageSquareIcon, UserCheckIcon } from "lucide-react";
import NoNotificationsFound from "../components/NoNotificationFound";
import useAuthUser from "../hooks/userAuthhook"; 
import { Link } from "react-router-dom";

const NotificationsPage = () => {
	const queryClient = useQueryClient();
	const { authUser } = useAuthUser(); 

	const { data: friendRequests, isLoading } = useQuery({
		queryKey: ["friendRequests"],
		queryFn: getFriendRequests,
	});

	const { mutate: acceptRequestMutation, isPending } = useMutation({
		mutationFn: acceptFriendRequest,
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ["friendRequests"] });
			queryClient.invalidateQueries({ queryKey: ["friends"] });
		},
	});
    //   ynha do variables h ek mai jo requestion nhi accept ki h bo hongi or ek mai accepted requests hongi jo past mai ki thi
	const incomingRequests = friendRequests?.incomingReqs || [];
	const acceptedRequests = friendRequests?.acceptedReqs || [];

	return (
		<div className="p-4 sm:p-6 lg:p-8">
			<div className="container mx-auto max-w-4xl space-y-8">
				<h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
					Notifications
				</h1>

				{isLoading ? (
					<div className="flex justify-center py-12">
						<span className="loading loading-spinner loading-lg"></span>
					</div>
				) : (
					<>
						{/* INCOMING REQUESTS */}
						{incomingRequests.length > 0 && (
							<section className="space-y-4">
								<h2 className="text-xl font-semibold flex items-center gap-2">
									<UserCheckIcon className="h-5 w-5 text-primary" />
									Friend Requests
									<span className="badge badge-primary ml-2">
										{incomingRequests.length}
									</span>
								</h2>

								<div className="space-y-3">
									{incomingRequests.map((request) => (
										<div
											key={request._id}
											className="card bg-base-200 shadow-sm hover:shadow-md transition-shadow"
										>
											<div className="card-body p-4">
												<div className="flex items-center justify-between">
													<div className="flex items-center gap-3">
														<div className="avatar w-14 h-14 rounded-full bg-base-300">
															<img
																src={request.sender?.profilePic || "/avatar-placeholder.png"}
																alt={request.sender?.username || "User"}
															/>
														</div>
														<div>
															<h3 className="font-semibold">
																{request.sender?.username || "Unknown User"}
															</h3>
															<div className="flex flex-wrap gap-1.5 mt-1">
																<span className="badge badge-secondary badge-sm">
																	Native: {request.sender?.nativelang || "N/A"}
																</span>
																<span className="badge badge-outline badge-sm">
																	Learning: {request.sender?.learninglang || "N/A"}
																</span>
															</div>
														</div>
													</div>

													<button
														className="btn btn-primary btn-sm"
														onClick={() => acceptRequestMutation(request._id)}
														disabled={isPending}
													>
														Accept
													</button>
												</div>
											</div>
										</div>
									))}
								</div>
							</section>
						)}

						{/* ACCEPTED REQUESTS */}
						{acceptedRequests.length > 0 && (
							<section className="space-y-4">
								<h2 className="text-xl font-semibold flex items-center gap-2">
									<BellIcon className="h-5 w-5 text-success" />
									New Connections
								</h2>
                                  {/* ynha jo request accept kar li h bo h  */}
								<div className="space-y-3">
									{acceptedRequests.map((notification) => {
										const otherUser =
											notification.sender?._id === authUser?._id
												? notification.recipient
												: notification.sender;

										if (!otherUser) return null;

										return (
											<div
												key={notification._id}
												className="card bg-base-200 shadow-sm"
											>
												<div className="card-body p-4">
													<div className="flex items-center gap-3">
														<div className="avatar mt-1">
															<div className="w-10 rounded-full">
																<img
																	src={otherUser.profilePic || "/avatar-placeholder.png"}
																	alt={otherUser.username}
																/>
															</div>
														</div>

                                                   {/*  ynha notification ke upar aa jega ki tum dono friends ho chat karna h to kar skte h or link bhi aa jegi*/}

														<div className="flex-1">
															<p className="text-sm my-1">
																You and{" "}
																<Link
																	to={`/chat/${otherUser._id}`}
																	className="font-semibold text-primary hover:underline"
																>
																	{otherUser.username || "a user"}
																</Link>{" "}
																are now friends.
															</p>
															<p className="text-xs flex items-center opacity-70">
																<ClockIcon className="h-3 w-3 mr-1" />
																Recently
															</p>
														</div>
														<Link
															to={`/chat/${otherUser._id}`}
															className="btn btn-sm btn-outline"
														>
															<MessageSquareIcon className="h-4 w-4 mr-2" />
															Chat
														</Link>
													</div>
												</div>
											</div>
										);
									})}
								</div>
							</section>
						)}

						{/* NO NOTIFICATIONS */}
						
						{incomingRequests.length === 0 &&
							acceptedRequests.length === 0 && <NoNotificationsFound />}
					</>
				)}
			</div>
		</div>
	);
};

export default NotificationsPage;
