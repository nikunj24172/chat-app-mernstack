import React, { useEffect } from "react";
import Messages from "./Messages";
import SendInput from "./SendInput";
import { useDispatch, useSelector } from "react-redux";
import { setSelectedUser } from "../redux/userSlice";

const MessageContainer = () => {
  const { selectedUser, authUser, onlineUsers } = useSelector(
    (store) => store.user,
  );
  console.log(authUser);
  const dispatch = useDispatch();
  const isOnline = onlineUsers?.includes(selectedUser?._id);

  return (
    <>
      {selectedUser !== null ? (
        <div className="flex flex-1 flex-col bg-black/10">
          <div className="flex items-center gap-4 border-b border-white/10 bg-black/20 px-6 py-4 backdrop-blur-xl">
            <div className="relative">
              <img
                src={selectedUser?.profilePhoto}
                alt="user-profile"
                className="h-12 w-12 rounded-full object-cover"
              />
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
            </div>

            <div>
              <h2 className="font-semibold text-white">
                {selectedUser?.fullName}
              </h2>

              <p className="text-sm text-green-400">
                {isOnline ? "Online" : "Offline"}
              </p>
            </div>
          </div>

          <Messages />
          <SendInput />
        </div>
      ) : (
        <div
          className="
    relative
    flex
    min-h-full
    flex-1
    items-center
    justify-center
    overflow-hidden
    bg-[#030712]
    px-6
    py-10
  "
        >
          {/* glow effects */}
          <div
            className="
      absolute
      left-[-120px]
      top-[-120px]
      h-[260px]
      w-[260px]
      rounded-full
      bg-indigo-500/20
      blur-3xl
    "
          />

          <div
            className="
      absolute
      bottom-[-120px]
      right-[-120px]
      h-[260px]
      w-[260px]
      rounded-full
      bg-cyan-500/20
      blur-3xl
    "
          />

          {/* content */}
          <div
            className="
      relative
      z-10
      flex
      max-w-xl
      flex-col
      items-center
      text-center
    "
          >
            {/* animated icon */}
            <div
              className="
        mb-8
        flex
        h-24
        w-24
        items-center
        justify-center
        rounded-[28px]
        border
        border-white/10
        bg-white/5
        shadow-2xl
        backdrop-blur-xl
        animate-pulse
      "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="h-12 w-12 text-indigo-400"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 12.76l.908-.01a2.25 2.25 0 012.244 2.244l.01.908m0 0l3.182-3.182m-3.182 3.182l3.182 3.182M21.75 11.24l-.908.01a2.25 2.25 0 00-2.244 2.244l-.01.908m0 0l-3.182-3.182m3.182 3.182l-3.182 3.182"
                />
              </svg>
            </div>

            {/* heading */}
            <h1
              className="
        text-4xl
        font-black
        tracking-tight
        text-white
        sm:text-5xl
      "
            >
              Welcome Back,
              <span className="block text-indigo-400">
                {authUser?.fullName}
              </span>
            </h1>

            {/* sub text */}
            <p
              className="
        mt-5
        max-w-md
        text-sm
        leading-relaxed
        text-gray-400
        sm:text-base
      "
            >
              Select a conversation from the sidebar and start chatting with
              your friends in real-time.
            </p>

            {/* status cards */}
            <div
              className="
        mt-10
        grid
        w-full
        gap-4
        sm:grid-cols-2
      "
            >
              <div
                className="
          rounded-3xl
          border
          border-white/10
          bg-white/5
          p-5
          backdrop-blur-xl
          transition-all
          duration-300
          hover:-translate-y-1
          hover:bg-white/10
        "
              >
                <h3 className="text-lg font-semibold text-white">
                  Real-Time Messaging
                </h3>

                <p className="mt-2 text-sm text-gray-400">
                  Instant message delivery with socket.io integration.
                </p>
              </div>

              <div
                className="
          rounded-3xl
          border
          border-white/10
          bg-white/5
          p-5
          backdrop-blur-xl
          transition-all
          duration-300
          hover:-translate-y-1
          hover:bg-white/10
        "
              >
                <h3 className="text-lg font-semibold text-white">
                  Online Users
                </h3>

                <p className="mt-2 text-sm text-gray-400">
                  See who is active and start chatting instantly.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MessageContainer;
