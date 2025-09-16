import { useEffect, useState } from "react"; 
import { useNavigate, useParams } from "react-router-dom"; // useParams: URL se id nikalne ke liye, useNavigate: page redirect karne ke liye
import useAuthUser from "../hooks/userAuthhook"; // custom hook jo login user ka data return karega
import { useQuery } from "@tanstack/react-query"; // API call karne aur data cache karne ke liye hook
import { getStreamToken } from "../lib/api"; // backend API function jo stream token laata hai

import {
  StreamVideo,
  StreamVideoClient,
  StreamCall,
  CallControls,
  SpeakerLayout,
  StreamTheme,
  CallingState,
  useCallStateHooks,
} from "@stream-io/video-react-sdk"; // Stream.io SDK ke components aur hooks (video call banane ke liye ready-made cheezein)

import "@stream-io/video-react-sdk/dist/css/styles.css"; // Stream.io ki default styling
import toast from "react-hot-toast"; // notification ke liye
import PageLoader from "../components/PageLoader"; // loading spinner component

const STREAM_API_KEY = import.meta.env.VITE_STREAM_API_KEY; // env file se API key lena

const CallPage = () => {
  const { id: callId } = useParams(); // URL se callId nikalna (jaise /call/123 → callId = 123)
  const [client, setClient] = useState(null); // stream client ko store karega
  const [call, setCall] = useState(null); // ek specific call object store karega
  const [isConnecting, setIsConnecting] = useState(true); // loading state (true jab tak connect ho raha hai)

  const { authUser, isLoading } = useAuthUser(); // login user ka data aur loading state

  const { data: tokenData } = useQuery({
    queryKey: ["streamToken"], // query ka naam
    queryFn: getStreamToken, // API call function
    enabled: !!authUser, // sirf tab chalega jab user logged in ho
  });

  useEffect(() => {
    const initCall = async () => {
      if (!tokenData?.token || !authUser || !callId) return; // agar token ya user ya callId na ho to return



      // stream call ko initilize kar rhe h 

      try {
        console.log("Initializing Stream video client...");

        const user = {
          id: authUser._id, // backend se aayi user id
          name: authUser.username, // username
          image: authUser.profilePic, // profile pic
        };

        const videoClient = new StreamVideoClient({
          apiKey: STREAM_API_KEY, // stream api key
          user, // upar banaya user object
          token: tokenData.token, // backend se aaya token
        });

        const callInstance = videoClient.call("default", callId); // ek nayi call banani ya join karni

        await callInstance.join({ create: true }); // call join karna (agar pehli baar hai to create bhi kar dega)

        console.log("Joined call successfully");

        setClient(videoClient); // client ko state me store karna
        setCall(callInstance); // call instance ko state me store karna
      } catch (error) {
        console.error("Error joining call:", error);
        toast.error("Could not join the call. Please try again."); // error dikha dena
      } finally {
        setIsConnecting(false); // loading state khatam
      }
    };

    initCall(); // function ko run karna
  }, [tokenData, authUser, callId]); // dependency array: jab ye change honge to useEffect chalega

  if (isLoading || isConnecting) return <PageLoader />; // agar user ya call connect ho raha hai to loader dikhana

  return (
    <div className="h-screen flex flex-col items-center justify-center">
      <div className="relative">
        {client && call ? ( // agar client aur call dono ban gaye hain tabhi call UI dikhega
          <StreamVideo client={client}>
            <StreamCall call={call}>
              {/* ye componenent neeche banaya h  */}
              <CallContent /> 
            </StreamCall>
          </StreamVideo>
        ) : (
          <div className="flex items-center justify-center h-full">
            <p>Could not initialize call. Please refresh or try again later.</p>
          </div>
        )}
      </div>
    </div>
  );
};

const CallContent = () => {
  const { useCallCallingState } = useCallStateHooks(); // hook jo call ki current state deta hai
  const callingState = useCallCallingState(); // state value lena

  const navigate = useNavigate(); // redirect karne ke liye

  if (callingState === CallingState.LEFT) return navigate("/"); 
  // agar user call chhod de to home page bhej dena

  return (
    <StreamTheme>
      <SpeakerLayout /> {/* participants ka layout */}
      <CallControls /> {/* mic, camera, leave buttons */}
    </StreamTheme>
  );
};

export default CallPage;

