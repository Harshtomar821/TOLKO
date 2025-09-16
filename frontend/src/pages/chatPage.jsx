import { useEffect, useState } from "react"; // React ke hooks: useState (state store), useEffect (side effects, jaise API call)
import { useParams } from "react-router-dom"; // URL se params nikalne ke liye (jaise /chat/123 se 123)
import useAuthUser from "../hooks/userAuthhook"; // custom hook jo login user ka data deta hai
import { useQuery } from "@tanstack/react-query"; // API call aur cache handle karne ke liye
import { getStreamToken } from "../lib/api"; // backend API se token laata hai
import "stream-chat-react/dist/css/v2/index.css"; // stream-chat-react ka default css
import "../index.css"; // apne project ka css
import { useThemeStore } from "../store/useThemeSelector"; // custom theme store (dark/light mode select karne ke liye)

import {
  Channel,
  ChannelHeader,
  Chat,
  MessageInput,
  MessageList,
  Thread,
  Window,
} from "stream-chat-react"; // stream-chat-react ke ready-made UI components


import { StreamChat } from "stream-chat"; // stream chat ka client SDK
import toast from "react-hot-toast"; // notification dikhane ke liye

import ChatLoader from "../components/ChatLoader"; // custom loading spinner
import CallButton from "../components/CallButton"; // video call button component

const STREAM_API_KEY = import.meta.env.VITE_STREAM_API_KEY; // env se stream API key lena

const ChatPage = () => {
  const { id: targetUserId } = useParams(); // ye basically url pr tumhari id deta h jo tumhe milti h 

  const [chatClient, setChatClient] = useState(null); // Stream chat client store karega
  const [channel, setChannel] = useState(null); // chat channel store karega
  const [loading, setLoading] = useState(true); // loading spinner ke liye

  const { authUser } = useAuthUser(); // logged-in user ka data lena

  const { data: tokenData } = useQuery({
    queryKey: ["streamToken"], // query ka naam
    queryFn: getStreamToken, // token laane wala function
    enabled: !!authUser, // sirf tab chale jab user login ho
  });

  useEffect(() => {
    const initChat = async () => {
      if (!tokenData?.token || !authUser) return; // agar token ya user na mile to kuch bhi return na karo
      try {
        console.log("Initializing stream chat client...");

        const client = StreamChat.getInstance(STREAM_API_KEY); // naya stream chat client banana 

        await client.connectUser(  //ynha user bana rhe h new chat ke liye 
          {
            id: authUser._id, // login user ka id
            name: authUser.username, // login user ka username
            image: authUser.profilePic,  // profile pic
          },
          tokenData.token // backend se mila token
        );

        // channelId banane ka logic
        const channelId = [authUser._id, targetUserId].sort().join("-"); 
        // dono ids ko sort karke join karna → taaki dono taraf se same channelId bane

        // channel banana (messaging type)
        const currChannel = client.channel("messaging", channelId, {
          members: [authUser._id, targetUserId], // channel members
        });

        await currChannel.watch(); // channel activate karna

        setChatClient(client); // client ko state me daalna
        setChannel(currChannel); // channel ko state me daalna
      } catch (error) {
        console.error("Error initializing chat:", error);
        toast.error("Could not connect to chat. Please try again."); // agar error aaya
      } finally {
        setLoading(false); // loading khatam
      }
    };

    initChat(); // function call karna
  }, [tokenData, authUser, targetUserId]); // dependencies (agar ye change ho to fir chalega)

  const handleVideoCall = () => {
    if (channel) {
      const callUrl = `${window.location.origin}/call/${channel.id}`; // call link generate karna

      channel.sendMessage({
        text: `I've started a video call. Join me here: ${callUrl}`, // message bhejna call link ke saath
      });

      toast.success("Video call link sent successfully!"); // success notification
    }
  };

  if (loading || !chatClient || !channel) return <ChatLoader />; // jab tak ready na ho tab loader dikhana


 // ynha neeche mostly cheejen stream se hi aai h 




  return (
    <div className="h-[93vh]">
      <Chat client={chatClient}> {/* stream chat client ko wrap karna */}
        <Channel channel={channel}> {/* current channel */}
          <div className="w-full relative">
            <CallButton handleVideoCall={handleVideoCall} /> {/* video call button */}

            {/* ynha se chat window start h  */}
            <Window> {/* chat window */}
              <ChannelHeader /> {/* upar header (username, status) */}
              <MessageList /> {/* purane messages */}
              <MessageInput focus /> {/* new message input */}
            </Window>
          </div>
          <Thread /> {/* reply thread */}
        </Channel>
      </Chat>
    </div>
  );
};

export default ChatPage;
