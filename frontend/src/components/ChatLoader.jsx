import { LoaderIcon } from "lucide-react";

function ChatLoader() {
  return (
    <div className="h-screen flex flex-col items-center justify-center p-4">
      <LoaderIcon className="animate-spin size-10 text-primary" />
      <p className="mt-4 text-center text-lg font-mono">Connecting to chat...

      </p> <br />
      <p ClassName = "text-green-700 font-bold font-serif"> Hang On , Good things take time ✨ </p>
    </div>
  );
}

export default ChatLoader;