import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import useAuthUser from "../hooks/userAuthhook";
import { completeOnboarding } from "../lib/api";
import { toast } from "react-hot-toast";
import { LANGUAGES } from "../constants/index.js";
import { LoaderIcon, ShipWheelIcon, ShuffleIcon, CameraIcon, MapPinIcon } from "lucide-react";

function OnboardingPage() {
  const { authUser } = useAuthUser();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const [formState, setFormState] = useState({
    username: authUser?.username || "",
    bio: authUser?.bio || "",
    nativelang: authUser?.nativelang || LANGUAGES[0].toLowerCase(),
    learninglang: authUser?.learninglang || LANGUAGES[0].toLowerCase(),
    location: authUser?.location || "",
    profilePic: authUser?.profilePic || "",
  });

  const { mutate: onboardingMutation, isPending } = useMutation({
    mutationFn: completeOnboarding,
    onSuccess: (updatedUser) => {
      toast.success("Profile onboarded successfully");
      queryClient.setQueryData(["authUser"], updatedUser);
      navigate("/home", { replace: true });
    },
    onError: (err) => toast.error(err?.message || "Something went wrong"),
  });


  /// formstate ek container h jisme saara data store ho rha h 
  const handleSubmit = (e) => {
    e.preventDefault();
    onboardingMutation({ ...formState, isonboarded: true }); // ⚡ lowercase match backend
  };

  // const handleRandomAvatar = () => {
  //   const idx = Math.floor(Math.random() * 100) + 1;
  //   setFormState({ ...formState, profilePic: `https://avatar.iran.liara.run/public/${idx}.png` });
  //   toast.success("Random profile picture generated!");
  // };

  const handleRandomAvatar = () => {
  const seed = Math.random().toString(36).substring(2, 10); // random string, har click pe naya
  setFormState((prev) => ({
    ...prev,
    profilePic: `https://api.dicebear.com/9.x/avataaars/png?seed=${seed}&size=128`,
  }));
  toast.success("Random profile picture generated!");
};

  return (
    <div className="flex items-center justify-center min-h-screen bg-base-100 p-4">
      <div className="w-full max-w-3xl mx-auto">
        <div className="card bg-base-200 shadow-xl">
          <div className="card-body p-6 sm:p-8">
            <h1 className="text-2xl sm:text-3xl font-bold text-center mb-6">Complete Your Profile</h1>
    
             {/* ynha se form start hua h  */}
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Avatar */}
              <div className="flex flex-col items-center justify-center space-y-4">
                {/* agar profile pic nhi h to camera laga do agar h to uska photo aa jaega  */}
                <div className="w-32 h-32 rounded-full bg-base-300 overflow-hidden">
                  {formState.profilePic ? (
                    <img src={formState.profilePic} alt="Profile Preview" className="w-full h-full object-cover" />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <CameraIcon className="w-12 h-12 text-base-content opacity-40" />
                    </div>
                  )}
                </div>
                {/* ynha apan ne button le liya h or random bale function ko call kar liya h */}
                <button type="button" onClick={handleRandomAvatar} className="btn btn-accent flex items-center gap-2">
                  <ShuffleIcon className="w-4 h-4" />
                  Generate Random Avatar
                </button>
              </div>

              {/* Username */}
              <div className="form-control">
                <label className="label"><span className="label-text">Full Name</span></label>
                <input type="text" value={formState.username} onChange={(e) => setFormState({ ...formState, username: e.target.value })} className="input input-bordered w-full" required />
              </div>

              {/* Bio */}
              <div className="form-control">
                <label className="label"><span className="label-text">Bio</span></label>
                <textarea value={formState.bio} onChange={(e) => setFormState({ ...formState, bio: e.target.value })} className="textarea textarea-bordered h-24" required />
              </div>

              {/* Languages */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label"><span className="label-text">Native Language</span></label>

                  {/* ynha select karenge kon si language le rhe h native ko */}
                  <select value={formState.nativelang} onChange={(e) => setFormState({ ...formState, nativelang: e.target.value })} className="select select-bordered w-full" required>
                    {LANGUAGES.map((lang) => <option key={lang} value={lang.toLowerCase()}>{lang}</option>)}
                  </select>
                </div>
                {/* ynha pr learning language ko select karenge  */}
                <div className="form-control">
                  <label className="label"><span className="label-text">Learning Language</span></label>
                  <select value={formState.learninglang} onChange={(e) => setFormState({ ...formState, learninglang: e.target.value })} className="select select-bordered w-full" required>
                    {LANGUAGES.map((lang) => <option key={lang} value={lang.toLowerCase()}>{lang}</option>)}
                  </select>
                </div>
              </div>

              {/* Location */}
              <div className="form-control relative">
                <label className="label"><span className="label-text">Location</span></label>
                <MapPinIcon className="absolute top-1/2 left-3 w-5 h-5 text-base-content opacity-70 -translate-y-1/2" />
                <input type="text" value={formState.location} onChange={(e) => setFormState({ ...formState, location: e.target.value })} className="input input-bordered w-full pl-10" required />
              </div>

              {/* Submit */}
              {/* agar pending mai h to button dubara click nhi kar paenge   OR  agar ye pending mai h too spin wheel dikhao agar nhi h to complete onboarding dikha do dono ko apan ne : se seprate kiya h  */}
              <button className="btn btn-primary w-full" type="submit" disabled={isPending}>
                {isPending ? <><LoaderIcon className="animate-spin w-5 h-5 mr-2" />Onboarding...</> : <><ShipWheelIcon className="w-5 h-5 mr-2" />Complete Onboarding</>}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OnboardingPage;
