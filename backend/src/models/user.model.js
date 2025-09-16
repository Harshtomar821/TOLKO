import mongoose from "mongoose";
import bcrypt from "bcryptjs"
const UserSchema=new mongoose.Schema({


username:
{type:String,
    required:true},

email:
{type:String,
    required:true,
    unique:true},

password:
{type:String,
    required:true,
    minlength:[6,"Password must be at least 6 characters long"]

},

bio:{
    type:String,
    default:""},

profilePic:
{type:String,
    default:""},

nativelang:
{type:String,
    default:"English"},

learninglang:
{type:String,
    default:""},

isonboarded:
{type:Boolean,
    default:false},

friends:[
    {type:mongoose.Schema.Types.ObjectId,ref:"User"}
],

},{timestamps:true})




UserSchema.pre("save",async function(next){
//    if passowrd is not modified then we will not hash it again

    if(!this.isModified("password")){
        return next()}

    try{
//    used to bcrypt the passsword before saving it to the database
const salt= await bcrypt.genSalt(10);
    this.password= await bcrypt.hash(this.password,salt);
    next();
    }
    catch(error){

        next(error);
   }
})






// User schema ke methods object me ek custom function add kar rahe hain
UserSchema.methods.matchPassword = async function(enteredPassword) {

  // bcrypt.compare() function ka use karke check karte hain
  // enteredPassword (jo user input karega) aur this.password (jo DB me hash form me store hai)
  // dono same hain ya nahi.
  const isPasswordCorrect = await bcrypt.compare(enteredPassword, this.password);

  // agar password match karta hai to true return karega, nahi to false
  return isPasswordCorrect;
}







const User= mongoose.model("User",UserSchema)
export default User;





// src/models/user.model.js

// import mongoose from "mongoose";
// import bcrypt from "bcryptjs";

// const UserSchema = new mongoose.Schema(
// 	{
// 		username: { type: String, required: true },
// 		email: { type: String, required: true, unique: true },
// 		password: {
// 			type: String,
// 			required: true,
// 			minlength: [6, "Password must be at least 6 characters long"],
// 		},
// 		bio: {
// 			type: String,
// 			default: "",
// 		},
// 		profilePic: { type: String, default: "" },
// 		nativelang: { type: String, default: "English" }, // Note: Consider renaming to nativeLanguage for consistency
// 		learninglang: { type: String, default: "" }, // Note: Consider renaming to learningLanguage for consistency
// 		isonboarded: { type: Boolean, default: false },

// 		// === FIX: Yahan default: [] add kiya gaya hai ===
// 		friends: {
// 			type: [
// 				{
// 					type: mongoose.Schema.Types.ObjectId,
// 					ref: "User",
// 				},
// 			],
// 			default: [], // Yeh sunishchit karega ki naye user ke liye yeh field undefined na ho
// 		},
// 	},
// 	{ timestamps: true }
// );

// UserSchema.pre("save", async function (next) {
// 	if (!this.isModified("password")) {
// 		return next();
// 	}
// 	try {
// 		const salt = await bcrypt.genSalt(10);
// 		this.password = await bcrypt.hash(this.password, salt);
// 		next();
// 	} catch (error) {
// 		next(error);
// 	}
// });

// UserSchema.methods.matchPassword = async function (enteredPassword) {
// 	const isPasswordCorrect = await bcrypt.compare(
// 		enteredPassword,
// 		this.password
// 	);
// 	return isPasswordCorrect;
// };

// const User = mongoose.model("User", UserSchema);
// export default User;