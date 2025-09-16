import { Link } from "react-router";
import { LANGUAGE_TO_FLAG } from "../constants/index.js";

const FriendCard = ({ friend }) => {
  return (
    <div className="card bg-base-200 hover:shadow-md transition-shadow">
      <div className="card-body p-4">

        {/* USER INFO */}
        <div className="flex items-center gap-3 mb-3">
          <div className="avatar size-12">
            <img src={friend.profilePic} alt={friend.username} />
          </div>
          <h3 className="font-semibold truncate">{friend.username}</h3>
        </div>
             {/* learning lang and native lang ka section  */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          <span className="badge badge-secondary text-xs">
            {getLanguageFlag(friend.nativelang)}
            Native: {friend.nativelang}
          </span>
          <span className="badge badge-outline text-xs">
            {getLanguageFlag(friend.learninglang)}
            Learning: {friend.learninglang}
          </span>
        </div>
        {/* ye friend se chat karne ke liye button link se wrap kar diya h  */}

        <Link to={`/chat/${friend._id}`} className="btn btn-outline w-full">
          Message
        </Link>
      </div>
    </div>
  );
};
export default FriendCard;

export function getLanguageFlag(language) {
  if (!language) return null;

  const langLower = language.toLowerCase();
  const countryCode = LANGUAGE_TO_FLAG[langLower];

  if (countryCode) {
    return (
      // ynha apan ne ek api use ki h flags ke liye 
      <img
        src={`https://flagcdn.com/24x18/${countryCode}.png`}
        alt={`${langLower} flag`}
        className="h-3 mr-1 inline-block"
      />
    );
  }
  return null;
}