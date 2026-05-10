import React, { useEffect, useRef } from "react";
import { useSelector } from "react-redux";

const Message = ({ message }) => {
  const scroll = useRef();
  const { authUser, selectedUser } = useSelector((state) => state.user);
  useEffect(() => {
    scroll.current?.scrollIntoView({ behavior: "smooth" });
  }, [message]);
  return (
    <div
      ref={scroll}
      className={`chat ${message?.senderId === authUser?._id ? "justify-end" : "justify-start"}`}
    >
      <div
        className={`
      max-w-[75%]
      rounded-3xl
      px-5
      py-3
      shadow-lg
      backdrop-blur-lg

      ${
        message?.senderId === authUser?._id
          ? "bg-indigo-600 text-white rounded-br-md"
          : "bg-white/10 text-white rounded-bl-md"
      }
    `}
      >
        <p className="text-sm leading-relaxed">{message?.message}</p>
        <span className="mt-1 block text-right text-[11px] text-gray-600">
          12:45 PM
        </span>
      </div>
    </div>
  );
};

export default Message;
