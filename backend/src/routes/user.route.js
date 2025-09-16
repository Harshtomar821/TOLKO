 import express from "express";
import { protectRoute } from "../middlewares/auth.route.middleware.js";
import { getRecommendedUsers, getMyFriends,sendFriendRequest, acceptFriendRequest,getFriendsRequests, outgoingFriendRequests } from "../controllers/user.controller.js";
 const router = express.Router();

 ///apply protect  middleware to all routes after this line
router.use(protectRoute);
 
router.get("/",getRecommendedUsers);
router.get("/friends",getMyFriends);

router.post("/friends-request/:id",sendFriendRequest);
router.put("/friends-request/:id/accept",acceptFriendRequest);
router.get("/friends-request",getFriendsRequests);
router.get("/outgoing-friends-requests",outgoingFriendRequests);












 export default router;