//  import FriendRequest from "../models/friend_request.model.js";
// import User from "../models/user.model.js";



// export async function getRecommendedUsers(req, res) {
//   try {
//     const currentUserId = req.user._id; // login kiya hua current user ka id
//     const currentUser = req.user;       // pura current user object

//     // Recommended users find kar rahe h
//     const RecommendedUsers = await User.find({
//       $and: [
//         {
//           _id: { $ne: currentUserId }, // current user khud result me na aaye
//         },
//         {
//           _id: { $nin: currentUser.friends  || []}, // current user ke friends result me na aaye
//         },
//         {
//           isonboarded: true, // sirf onboarded users hi aaye
//         },
//       ],
//     });

//     // agar sab thik chala to response bhej do
//     res.status(200).json({  RecommendedUsers });
//   } catch (error) {
//     // agar error aaya to console me print aur client ko 500 error bhej do
//     console.error("Error fetching recommended users", error);
//     res
//       .status(500)
//       .json({ success: false, message: "Error fetching recommended users" });
//   }
// }







// // Friends list nikalne ke liye async function banaya h
// export async function getMyFriends(req, res) {
//   try {
//     // Current logged-in user ka _id le kar database me search kar rahe h
//     // .select("friends") ka matlab h ki sirf friends field laao, baki fields skip ho jayengi
//     // .populate("friends", "...") ka matlab h ki friends field jo ObjectId references h, unko actual User documents me replace kar do
//     // aur sirf specified fields (username, profilePic, bio, location, nativelang, learninglang) hi bhejo
//     const user = await User.findById(req.user._id)
//       .select("friends")
//       .populate(
//         "friends",
//         "username profilePic bio location nativelang learninglang"
//       );

//     // Agar user mil gaya h to uske friends ko response me bhej rahe h
//     // JSON response me "friends" key ke andar user.friends array bhej diya
//     res.status(200).json({ friends: user.friends });
//   } catch (error) {
//     // Agar koi error aaya to console me log karo
//     console.error("Error fetching friends list", error);

//     // Client ko error response bhej do 500 status ke sath
//     res.status(500).json({
//       success: false,
//       message: "Error fetching friends list",
//     });
//   }
// }


// export async function sendFriendRequest(req, res) {
//   try {
//     const myId = req.user._id; // Jo user currently login h uska id (sender)
//     const { id: recipientId } = req.params; // Jisko request bhejni h (recipient)

//     // 1. Prevent request to yourself
//     if (myId.toString()=== recipientId.toString()) {
//       return res
//         .status(400)
//         .json({ message: "You cannot send friend request to yourself" });
//     }

//     // 2. Check if recipient exists
//     const recipient = await User.findById(recipientId);
//     if (!recipient) {
//       return res.status(404).json({ message: "Recipient user not found" });
//     }

//     // 3. Check if already in recipient's pending requests
//     if (recipient.friendRequests.includes(myId)) {
//       return res
//         .status(400)
//         .json({ message: "Friend request already sent" });
//     }

//     // 4. Check if a FriendRequest doc already exists (either direction)
//     const existingRequest = await FriendRequest.findOne({
//       $or: [
//         { sender: myId, recipient: recipientId },   // me → recipient
//         { sender: recipientId, recipient: myId },   // recipient → me
//       ],
//     });

//     if (existingRequest) {
//       return res
//         .status(400)
//         .json({ message: "Friend request already exists" });
//     }

//     // 5. Create new FriendRequest entry
//     const friendRequest = await FriendRequest.create({
//       sender: myId,
//       recipient: recipientId,
//     });

//     // 6. Send success response
//     res.status(201).json({
//       message: "Friend request sent successfully",
//       friendRequest,
//     });
//   } catch (err) {
//     console.error("Error in send friend request", err);
//     res
//       .status(500)
//       .json({ message: "Internal server error in friend request" });
//   }
// }


// export async function acceptFriendRequest(req, res) {
//   try {
//     const { id: requestId } = req.params; // Friend request ki id

//     // 1. Find the friend request
//     const friendRequest = await FriendRequest.findById(requestId);
//     if (!friendRequest) {
//       return res.status(404).json({ message: "Friend request not found" });
//     }

//     // 2. Verify if current user is the recipient
//     if (friendRequest.recipient.toString() !== req.user._id.toString()) {
//       return res.status(403).json({
//         message: "You are not authorized to accept this request",
//       });
//     }

//     // 3. Mark as accepted
//     friendRequest.status = "accepted";
//     await friendRequest.save();

//     // ⚡ Ideally, yaha dono users ke "friends" list me add karna h meri id uske friends me aur uski id meri friends me save ho jaegi
//     await User.findByIdAndUpdate(friendRequest.sender, {
//       $addToSet: { friends: friendRequest.recipient }, // meri friends list me sender add kar do
//       // $addToSet se duplicate entries nahi banengi
//       //ynha recipient ek id h jo ki ObjectId type ka h ye hi mera id h jo ki mujhe req.user._id se milta h
//     });
//     await User.findByIdAndUpdate(friendRequest.recipient, {
//       $addToSet: { friends: friendRequest.sender }, // sender ki friends list me mujhe add kar do
//     })
   

//     res.status(200).json({ message: "Friend request accepted" });


//   } catch (error) {
//     console.error("Error in accept friend request", error);
//     res
//       .status(500)
//       .json({ message: "Internal server error while accepting request" });
//   }
// }

//   // ye function mere ko wo sare friend requests dega jo mere ko aaye h

// export async function getFriendsRequests(req, res) {
  
//   try{

//     // mujhe wo sare friend requests chahiye jo mere ko aaye h mai notification ke roop me dikhana chahata hu mtlb ye mujhe notification mai dikhenge
//     const incomingRequests = await FriendRequest.find({
//    recipient: req.user._id,
//    status: "pending"
//     }).populate("sender","username profilePic bio location nativelang learninglang");
    
//     // mujhe accept ho chuke requests bhi chahiye jo maine bheje the or jo maine accept kar diye
//     // taki mai unhe bhi dikhau ki ye log mere friend ban chuke h
//     const acceptedRequests = await FriendRequest.find({
//       $or:[
//         {recipient:req.user._id,status:"accepted"},
//         {sender:req.user._id,status:"accepted"}
//       ]
//        }).populate("sender recipient","username profilePic bio location nativelang learninglang");
//        res.status(200).json({incomingRequests,acceptedRequests
//   })
// }
//   catch(error){
//    console.error("Error in getting friend requests", error);
//    res
//      .status(500)
//      .json({ message: "Internal server error while getting friend requests" });
//   }



// }

// // isme apan dekhenge jo request maine bheje h wo pending me h ya accept ho chuke h
// export async function outgoingFriendRequests(req, res) {

//   try {

//      const outgoingRequests = await FriendRequest.find({
//       sender: req.user._id,
//       status: { $in: ["pending", "accepted"] } // sirf pending aur accepted requests hi chahiye
//      }).populate("recipient","username profilePic bio location nativelang learninglang");
//      res.json({ outgoingRequests });





    
//   } catch (error) {
//     console.error("Error in getting outgoing friend requests", error);
//     res
//       .status(500)
//       .json({ message: "Internal server error while getting outgoing requests" });
    
//   }


// }
// src/controllers/user.controller.js

// import FriendRequest from "../models/friend_request.model.js";
// import User from "../models/user.model.js";

// export async function getRecommendedUsers(req, res) {
// 	// ... (Aapka baaki ka code yahan aayega, usmein koi galti nahi hai)
// 	try {
// 		const currentUserId = req.user._id;
// 		const currentUser = req.user;

// 		const recommendedUsers = await User.find({
// 			$and: [
// 				{ _id: { $ne: currentUserId } },
// 				{ _id: { $nin: currentUser.friends || [] } },
// 				{ isonboarded: true },
// 			],
// 		});

// 		res.status(200).json(recommendedUsers); // Frontend ko seedha array bhejna behtar hai
// 	} catch (error) {
// 		console.error("Error fetching recommended users", error);
// 		res.status(500).json({ message: "Error fetching recommended users" });
// 	}
// }

// export async function getMyFriends(req, res) {
// 	// ... (Aapka baaki ka code yahan aayega, usmein koi galti nahi hai)
// 	try {
// 		const user = await User.findById(req.user._id)
// 			.select("friends")
// 			.populate("friends", "username profilePic bio location nativelang learninglang");

// 		res.status(200).json(user.friends); // Frontend ko seedha array bhejna behtar hai
// 	} catch (error) {
// 		console.error("Error fetching friends list", error);
// 		res.status(500).json({ message: "Error fetching friends list" });
// 	}
// }

// // === YEH FUNCTION THEEK KIYA GAYA HAI ===
// export async function sendFriendRequest(req, res) {
// 	try {
// 		const myId = req.user._id;
// 		const { id: recipientId } = req.params;

// 		// 1. Khud ko request na bhej sakein
// 		if (myId.toString() === recipientId.toString()) {
// 			return res.status(400).json({ error: "You cannot send friend request to yourself" });
// 		}

// 		// 2. Recipient maujood hai ya nahi
// 		const recipient = await User.findById(recipientId);
// 		if (!recipient) {
// 			return res.status(404).json({ error: "Recipient user not found" });
// 		}
		
// 		// 3. Pehle se dost hain ya nahi
// 		// Note: Model mein default:[] add karne ke baad, 'recipient.friends &&' ki zaroorat nahi, par yeh ek acchi practice hai
// 		if (recipient.friends && recipient.friends.includes(myId)) {
// 			return res.status(400).json({ error: "You are already friends" });
// 		}

// 		// === FIX: WOH GALAT 'IF' CONDITION HATA DI GAYI HAI ===
// 		// Neeche wali 'if' condition galat thi kyunki User model mein 'friendRequests' field nahi hai.
// 		/*
// 		if (recipient.friendRequests.includes(myId)) {
// 			return res
// 				.status(400)
// 				.json({ message: "Friend request already sent" });
// 		}
// 		*/

// 		// 4. FriendRequest document pehle se hai ya nahi (yeh check sahi hai)
// 		const existingRequest = await FriendRequest.findOne({
// 			$or: [
// 				{ sender: myId, recipient: recipientId },
// 				{ sender: recipientId, recipient: myId },
// 			],
// 		});

// 		if (existingRequest) {
// 			return res.status(400).json({ error: "Friend request already exists or has been sent to you" });
// 		}

// 		// 5. Nayi FriendRequest banayein
// 		const friendRequest = await FriendRequest.create({
// 			sender: myId,
// 			recipient: recipientId,
// 		});

// 		// 6. Success response bhejein
// 		res.status(201).json({
// 			message: "Friend request sent successfully",
// 			friendRequest,
// 		});
// 	} catch (err) {
// 		console.error("Error in send friend request", err);
// 		res.status(500).json({ error: "Internal server error" });
// 	}
// }

// export async function acceptFriendRequest(req, res) {
// 	// ... (Aapka baaki ka code yahan aayega, usmein koi galti nahi hai)
// 	try {
// 		const { id: requestId } = req.params;

// 		const friendRequest = await FriendRequest.findById(requestId);
// 		if (!friendRequest) {
// 			return res.status(404).json({ message: "Friend request not found" });
// 		}

// 		if (friendRequest.recipient.toString() !== req.user._id.toString()) {
// 			return res.status(403).json({ message: "You are not authorized to accept this request" });
// 		}

// 		// Update friends lists for both users
// 		await User.findByIdAndUpdate(friendRequest.sender, {
// 			$addToSet: { friends: friendRequest.recipient },
// 		});
// 		await User.findByIdAndUpdate(friendRequest.recipient, {
// 			$addToSet: { friends: friendRequest.sender },
// 		});
		
// 		// Delete the friend request after it has been accepted
// 		await FriendRequest.findByIdAndDelete(requestId);

// 		res.status(200).json({ message: "Friend request accepted" });
// 	} catch (error) {
// 		console.error("Error in accept friend request", error);
// 		res.status(500).json({ message: "Internal server error" });
// 	}
// }

// export async function getFriendsRequests(req, res) {
//     // ... (Aapka baaki ka code yahan aayega, usmein koi galti nahi hai)
// 	try {
// 		const incomingRequests = await FriendRequest.find({
// 			recipient: req.user._id,
// 			status: "pending",
// 		}).populate("sender", "username profilePic bio location nativelang learninglang");

// 		res.status(200).json(incomingRequests);
// 	} catch (error) {
// 		console.error("Error in getting friend requests", error);
// 		res.status(500).json({ message: "Internal server error" });
// 	}
// }

// export async function outgoingFriendRequests(req, res) {
//     // ... (Aapka baaki ka code yahan aayega, usmein koi galti nahi hai)
// 	try {
// 		const outgoingRequests = await FriendRequest.find({
// 			sender: req.user._id,
// 			status: "pending",
// 		}).populate("recipient", "username profilePic bio location nativelang learninglang");
// 		res.status(200).json(outgoingRequests);
// 	} catch (error) {
// 		console.error("Error in getting outgoing friend requests", error);
// 		res.status(500).json({ message: "Internal server error" });
// 	}
// }





import FriendRequest from "../models/friend_request.model.js";
import User from "../models/user.model.js";

export async function getRecommendedUsers(req, res) {
	try {
		const currentUserId = req.user._id; // login kiya hua current user ka id
		const currentUser = req.user; // pura current user object

		// Recommended users find kar rahe h
		const RecommendedUsers = await User.find({
			$and: [
				{
					_id: { $ne: currentUserId }, // current user khud result me na aaye
				},
				{
					_id: { $nin: currentUser.friends || [] }, // current user ke friends result me na aaye
				},
				{
					isonboarded: true, // sirf onboarded users hi aaye
				},
			],
		});

		// agar sab thik chala to response bhej do
		res.status(200).json({ RecommendedUsers });
	} catch (error) {
		// agar error aaya to console me print aur client ko 500 error bhej do
		console.error("Error fetching recommended users", error);
		res.status(500).json({ success: false, message: "Error fetching recommended users" });
	}
}

// Friends list nikalne ke liye async function banaya h
export async function getMyFriends(req, res) {
	try {
		// Current logged-in user ka _id le kar database me search kar rahe h
		// .select("friends") ka matlab h ki sirf friends field laao, baki fields skip ho jayengi
		// .populate("friends", "...") ka matlab h ki friends field jo ObjectId references h, unko actual User documents me replace kar do
		// aur sirf specified fields (username, profilePic, bio, location, nativelang, learninglang) hi bhejo
		const user = await User.findById(req.user._id)
			.select("friends")
			.populate("friends", "username profilePic bio location nativelang learninglang");

		// Agar user mil gaya h to uske friends ko response me bhej rahe h
		// JSON response me "friends" key ke andar user.friends array bhej diya
		res.status(200).json({ friends: user.friends });
	} catch (error) {
		// Agar koi error aaya to console me log karo
		console.error("Error fetching friends list", error);

		// Client ko error response bhej do 500 status ke sath
		res.status(500).json({
			success: false,
			message: "Error fetching friends list",
		});
	}
}

export async function sendFriendRequest(req, res) {
	try {
		const myId = req.user._id; // Jo user currently login h uska id (sender)
		const { id: recipientId } = req.params; // Jisko request bhejni h (recipient)

		// 1. Prevent request to yourself
		if (myId.toString() === recipientId.toString()) {
			return res.status(400).json({ message: "You cannot send friend request to yourself" });
		}

		// 2. Check if recipient exists
		const recipient = await User.findById(recipientId);
		if (!recipient) {
			return res.status(404).json({ message: "Recipient user not found" });
		}

		// === YAHAN SE GALAT CODE HATA DIYA GAYA HAI ===
		// Neeche wala block error de raha tha kyunki `User` model mein `friendRequests` array nahi hai.
		/*
        if (recipient.friendRequests.includes(myId)) {
          return res
            .status(400)
            .json({ message: "Friend request already sent" });
        }
        */

		// 4. Check if a FriendRequest doc already exists (either direction)
		const existingRequest = await FriendRequest.findOne({
			$or: [
				{ sender: myId, recipient: recipientId }, // me → recipient
				{ sender: recipientId, recipient: myId }, // recipient → me
			],
		});

		if (existingRequest) {
			return res.status(400).json({ message: "Friend request already exists" });
		}

		// 5. Create new FriendRequest entry
		const friendRequest = await FriendRequest.create({
			sender: myId,
			recipient: recipientId,
		});

		// 6. Send success response
		res.status(201).json({
			message: "Friend request sent successfully",
			friendRequest,
		});
	} catch (err) {
		console.error("Error in send friend request", err);
		res.status(500).json({ message: "Internal server error in friend request" });
	}
}

export async function acceptFriendRequest(req, res) {
	try {
		const { id: requestId } = req.params; // Friend request ki id

		// 1. Find the friend request
		const friendRequest = await FriendRequest.findById(requestId);
		if (!friendRequest) {
			return res.status(404).json({ message: "Friend request not found" });
		}

		// 2. Verify if current user is the recipient
		if (friendRequest.recipient.toString() !== req.user._id.toString()) {
			return res.status(403).json({
				message: "You are not authorized to accept this request",
			});
		}

		// 3. Mark as accepted
		friendRequest.status = "accepted";
		await friendRequest.save();

		// ⚡ Ideally, yaha dono users ke "friends" list me add karna h meri id uske friends me aur uski id meri friends me save ho jaegi
		await User.findByIdAndUpdate(friendRequest.sender, {
			$addToSet: { friends: friendRequest.recipient }, // meri friends list me sender add kar do
			// $addToSet se duplicate entries nahi banengi
			//ynha recipient ek id h jo ki ObjectId type ka h ye hi mera id h jo ki mujhe req.user._id se milta h
		});
		await User.findByIdAndUpdate(friendRequest.recipient, {
			$addToSet: { friends: friendRequest.sender }, // sender ki friends list me mujhe add kar do
		});

		res.status(200).json({ message: "Friend request accepted" });
	} catch (error) {
		console.error("Error in accept friend request", error);
		res.status(500).json({ message: "Internal server error while accepting request" });
	}
}

// === YEH FUNCTION THEEK KAR DIYA GAYA HAI ===
export async function getFriendsRequests(req, res) {
	try {
		// Frontend `fullName`, `nativeLanguage`, aur `learningLanguage` expect kar raha hai.
		// NOTE: Agar aapke User model mein inke naam alag hain (jaise `username`, `nativelang`),
		// toh is line mein model waale naam hi use karein.
		const fieldsToPopulate = "fullName username profilePic bio location nativeLanguage learningLanguage nativelang learninglang";

		// mujhe wo sare friend requests chahiye jo mere ko aaye h mai notification ke roop me dikhana chahata hu mtlb ye mujhe notification mai dikhenge
		const incomingRequests = await FriendRequest.find({
			recipient: req.user._id,
			status: "pending",
		}).populate("sender", fieldsToPopulate);

		// mujhe accept ho chuke requests bhi chahiye jo maine bheje the or jo maine accept kar diye
		// taki mai unhe bhi dikhau ki ye log mere friend ban chuke h
		const acceptedRequests = await FriendRequest.find({
			$or: [
				{ recipient: req.user._id, status: "accepted" },
				{ sender: req.user._id, status: "accepted" },
			],
		}).populate("sender recipient", fieldsToPopulate);

		// Frontend `incomingReqs` aur `acceptedReqs` expect kar raha hai, isliye humne naam badal diye
		res.status(200).json({
			incomingReqs: incomingRequests,
			acceptedReqs: acceptedRequests,
		});
	} catch (error) {
		console.error("Error in getting friend requests", error);
		res.status(500).json({ message: "Internal server error while getting friend requests" });
	}
}
// === BADLAAV YAHAN KHATAM HUA ===

// isme apan dekhenge jo request maine bheje h wo pending me h ya accept ho chuke h
export async function outgoingFriendRequests(req, res) {
	try {
		const outgoingRequests = await FriendRequest.find({
			sender: req.user._id,
			status: { $in: ["pending", "accepted"] }, // sirf pending aur accepted requests hi chahiye
		}).populate("recipient", "username profilePic bio location nativelang learninglang");
		res.json({ outgoingRequests });
	} catch (error) {
		console.error("Error in getting outgoing friend requests", error);
		res.status(500).json({ message: "Internal server error while getting outgoing requests" });
	}
}