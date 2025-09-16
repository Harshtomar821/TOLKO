import { useQuery } from "@tanstack/react-query";
import { getAuthUser } from "../lib/api";

const useAuthUser = () => {
  const { data, isLoading, refetch } = useQuery({
    queryKey: ["authUser"],
    queryFn: getAuthUser,
    retry: false,
    enabled: true,
  });

  return {
    isLoading,
    authUser: data?.user || null, // ⚡ ensures null if no user
    refetch,
  };
};

export default useAuthUser;
// ye authuser hook h userauthrised h ya nhi isse pta lagta h like koi user aaya to uska othentification bhi to knhi na knhi store karna hoga to bo ynha hota h 