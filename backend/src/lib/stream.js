import {StreamChat } from "stream-chat"
import "dotenv/config.js"
const api_key=process.env.STREAM_API_KEY;
const api_secret=process.env.STREAM_API_SECRET;

if(!api_key || !api_secret) {
    console.error("stream api key and secret are required they are missing");
    process.exit(1);
}
const streamClient=StreamChat.getInstance(api_key,api_secret);
 export const CreateStreamUser = async (userData) => {
    try{
      await streamClient.upsertUsers([userData])
      return userData;

    }
    catch(error){
        console.error("error creating stream user",error);
        throw error;
    }
}
export const generateStreamToken=(userId)=>{
    try {
        const userIdstr=userId.toString();// userId ko string me convert kar diya
        return streamClient.createToken(userIdstr);
    } catch (error) {
        console.error("error generating stream token",error);
        
    }
}
;