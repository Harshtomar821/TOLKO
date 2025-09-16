// import User from "../models/user.model.js";
// import jwt from "jsonwebtoken";
// import bcrypt from "bcryptjs";

// import {StreamChat } from "stream-chat"
// import  {CreateStreamUser}  from "../lib/stream.js";






// // export async function signup(req, res) {   // async add kiya kyuki await use ho raha h
// //     // data user bhej rha h store karane ke liye db me
// //     const { username, email, password} = req.body; 
// //     try{
// //         if(!username || !email || !password){
// //             return res.status(400).send({message:"All fields are required"})
// //         }

// //         if(password.length < 6){
// //             return res.status(400).send({message:"Password must be at least 6 characters"})
// //         }

// //         const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// //         if (!emailRegex.test(email)) {
// //             return res.status(400).json({ message: "Invalid email format" });
// //         }

// //         const userExists = await User.findOne({ email });   // await fix kiya
// //         if(userExists){
// //             return res.status(400).send({message:"Email already exists,please use different email for signup"})
// //         }

// //         const ndx=Math.floor(Math.random()*100)+1;
// //         const randomAvatar=`https://avatar.iran.liara.run/public/${ndx}.png`;

// //         // const hashedPassword = await bcrypt.hash(password, 10); // password hash kiya

// //         const newUser = await User.create({   // create use kiya without 'new'
// //             username,
// //             email,
// //             // password: hashedPassword,
            

// //             password,
// //             profilePic: randomAvatar
// //         })
// //         // Create a Stream user for the new user
// //           try{
// //             await upsertStreamUser({
// //             id: newUser._id.toString(),
// //             name: newUser.username,
// //             image: newUser.profilePic,
// //           });


// //         } catch (error) {
// //           console.error("Error creating Stream user:", error);
// //           }
// //         const token =jwt.sign({UserId:newUser._id},process.env.JWT_SECRET,{expiresIn:"7d"})
// //         res.cookie("jwt",token,{
// //             maxAge:7*24*60*60*1000, // Cookie will expire in 7 days
// //             httpOnly:true,  // Cookie cannot be accessed via JavaScript (protects against XSS)
// //             sameSite:"strict", // Allow cookie to be sent in cross-site requests (needed for frontend-backend on different domains)
// //             secure:process.env.NODE_ENV==="production"  // Cookie will only be sent over HTTPS (secure connection)
// //         })

// //         res.json({message:"User created successfully",token})

// //     } catch(err){
// //         console.log(`error in signup controller ${err}`)
// //         res.status(500).send({message:"Internal server error"})
// //     }
// // }

// export async function signup(req, res) {
//   const { username, email, password } = req.body;
//   try {
//     if (!username || !email || !password) {
//       return res.status(400).send({ message: "All fields are required" });
//     }

//     if (password.length < 6) {
//       return res.status(400).send({ message: "Password must be at least 6 characters" });
//     }

//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//     if (!emailRegex.test(email)) {
//       return res.status(400).json({ message: "Invalid email format" });
//     }

//     const userExists = await User.findOne({ email });
//     if (userExists) {
//       return res.status(400).send({ message: "Email already exists, please use different email for signup" });
//     }
 
//     const ndx = Math.floor(Math.random() * 100) + 1;
//     const randomAvatar = `https://avatar.iran.liara.run/public/${ndx}.png`;

//     // ✅ plain password pass karo, hashing model ke pre("save") hook me hoga
//     const newUser = await User.create({
//       username,
//       email,
//       password,
//       profilePic: randomAvatar,
//     });

//     try {
//       await CreateStreamUser({
//         id: newUser._id.toString(),
//         name: newUser.username,
//         image: newUser.profilePic
//       });
//       console.log("Stream user created successfully", newUser.username);
//     } catch (error) {
//       console.error("Error creating Stream user:", error);
//     }

//     // ✅ token me correct id use karo
//     const token = jwt.sign({ userId: newUser._id }, process.env.JWT_SECRET, {
//       expiresIn: "7d",
//     });

//     res.cookie("jwt", token, {
//       maxAge: 7 * 24 * 60 * 60 * 1000,
//       httpOnly: true,
//       sameSite: "strict",
//       secure: process.env.NODE_ENV === "production",
//     });

//     res.status(201).json({ message: "User created successfully", token, user: newUser });
//   } catch (err) {
//     console.log(`error in signup controller ${err}`);
//     res.status(500).send({ message: "Internal server error" });
//   }
// }







   
// export async function login(req, res) {
//   try {
//     const { email, password } = req.body;

//     // Step 1: check required fields
//     if (!email || !password) {
//       return res.status(400).send({ message: "All fields are required" });
//     }

//     // Step 2: find user
//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(401).send({ message: "Invalid email or password" });
//     }

//     // Step 3: check password
//     const isPasswordCorrect = await user.matchPassword(password);
//     if (!isPasswordCorrect) {
//       return res.status(401).send({ message: "Invalid  password" });
//     }

//     // Step 4: generate token (user._id not User._id)
//     const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, {
//       expiresIn: "7d",  
//     });

//     // Step 5: set cookie
//     res.cookie("jwt", token, {
//       maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
//       httpOnly: true,
//       sameSite: "strict",
//       secure: process.env.NODE_ENV === "production",
//     });

//     // Step 6: send final response
//     return res.status(200).json({
//       success: true,
//       message: "Login successful",
//       user,
//       token,
//     });
//   } catch (err) {
//     console.log(`error in login controller ${err}`);
//     return res.status(500).send({ message: "Internal server error" });
//   }
// }













// export function logout(req, res){
//     res.clearCookie("jwt")
//     res.status(200).json({success:true,message:"User logged out successfully"})
// }





// export async function onboard(req,res){
   
//  try{
//   const userId = req.user._id;
//   const { username,bio,nativelang,learninglang,location } = req.body;
//   if(!username || !bio || !nativelang || !learninglang || !location){
//     return res.status(400).json({message:"All fields are required for onboarding",missingfields:[
//       !username && "username",
//       !bio && "bio",
//       !nativelang && "nativelang",  
//       !learninglang && "learninglang",
//       !location && "location"
//     ]})
//   }
//   const updateuser= await  User.findByIdAndUpdate(userId,{
//       ...req.body,
//       isonboarded:true
//   },{new:true})
//   if(!updateuser){
//     return res.status(404).json({message:"User not found"})
//   }

//     try{

//        await  CreateStreamUser({
//       id: updateuser._id.toString(),
//       name: updateuser.username,
//       image: updateuser.profilePic,
//     });

    
//      console.log(`  Stream user onboard updated successfully: ${updateuser.username}`);
//   }
//     catch(error){
//       console.error("Error during stream user onboard update", error);
//     }
//     res.status(200).json({message:"User onboarded successfully",user:updateuser})




//   } catch(error){
//     console.error("Error during onboarding:", error);
//     res.status(500).json({message:"Internal server error during onboarding"})
//  }

// }



import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { CreateStreamUser } from "../lib/stream.js";

// Signup
export async function signup(req, res) {
  const { username, email, password } = req.body;
  try {
    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "Email already exists" });
    }

    const randomAvatar = `https://avatar.iran.liara.run/public/${Math.floor(Math.random() * 100) + 1}.png`;

    const newUser = await User.create({ username, email, password, profilePic: randomAvatar });

    try {
      await CreateStreamUser({
        id: newUser._id.toString(),
        name: newUser.username,
        image: newUser.profilePic,
      });
    } catch (err) {
      console.error("Stream creation error:", err);
    }

    const token = jwt.sign({ userId: newUser._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.cookie("jwt", token, {
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    });

    res.status(201).json({ message: "User created successfully", token, user: newUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
}

// Login
export async function login(req, res) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "All fields required" });

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid email or password" });

    const isPasswordCorrect = await user.matchPassword(password);
    if (!isPasswordCorrect) return res.status(401).json({ message: "Invalid password" });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

    res.cookie("jwt", token, {
      maxAge: 7 * 24 * 60 * 60 * 1000,
      httpOnly: true,
      sameSite: "strict",
      secure: process.env.NODE_ENV === "production",
    });

    res.status(200).json({ message: "Login successful", token, user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
}

// Logout
export function logout(req, res) {
  res.clearCookie("jwt");
  res.status(200).json({ success: true, message: "User logged out successfully" });
}

// Onboard
export async function onboard(req, res) {
  try {
    const userId = req.user._id;
    const { username, bio, nativelang, learninglang, location } = req.body;

    if (!username || !bio || !nativelang || !learninglang || !location) {
      return res.status(400).json({
        message: "All fields are required",
        missingFields: [
          !username && "username",
          !bio && "bio",
          !nativelang && "nativelang",
          !learninglang && "learninglang",
          !location && "location",
        ].filter(Boolean),
      });
    }

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { ...req.body, isonboarded: true },
      { new: true }
    );

    if (!updatedUser) return res.status(404).json({ message: "User not found" });

    try {
      await CreateStreamUser({
        id: updatedUser._id.toString(),
        name: updatedUser.username,
        image: updatedUser.profilePic,
      });
    } catch (err) {
      console.error("Stream update error:", err);
    }

    res.status(200).json({ message: "User onboarded successfully", user: updatedUser });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Internal server error" });
  }
}
