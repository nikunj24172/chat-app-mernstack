import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedUser } from "../redux/userSlice";

const OtherUser = ({ user }) => {
  const dispatch = useDispatch();
  const { selectedUser, onlineUsers } = useSelector((store) => store.user);
  const isOnline = onlineUsers?.includes(user._id);
  const selectedUserHandler = (user) => {
    dispatch(setSelectedUser(user));
  };
  return (
    <>
      <div
        onClick={() => selectedUserHandler(user)}
        className={`
    mb-2
    flex
    cursor-pointer
    items-center
    gap-3
    rounded-2xl
    p-3
    transition-all
    duration-300
    hover:bg-white/10

    ${
      selectedUser?._id === user?._id
        ? "bg-indigo-500/20 border border-indigo-500/30"
        : ""
    }
  `}
      >
        {/* avatar */}
        <div className="relative">
          <img
            src={user?.profilePhoto}
            alt=""
            className="
        h-14
        w-14
        rounded-full
        object-cover
        border
        border-white/10
      "
          />

          {isOnline && (
            <div
              className="
          absolute
          bottom-0
          right-0
          h-3
          w-3
          rounded-full
          bg-green-500
          ring-2
          ring-black
        "
            />
          )}
        </div>

        {/* info */}
        <div className="flex-1 overflow-hidden">
          <h2 className="truncate font-semibold text-white">
            {selectedUser?.fullName}
          </h2>

          <p className="truncate text-sm text-gray-400">Active now</p>
        </div>
      </div>
    </>
  );
};

export default OtherUser;
