import React, { useState } from "react";
import { IoSend } from "react-icons/io5";
import axiosConfig from "../api/axiosInstance";
import { useDispatch, useSelector } from "react-redux";
import { setMessages } from "../redux/messageSlice";

const SendInput = () => {
  const [message, setMessage] = useState("");
  const dispatch = useDispatch();
  const { selectedUser } = useSelector((store) => store.user);
  const { messages } = useSelector((store) => store.message);

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      const response = await axiosConfig.post(
        `/api/v1/message/send/${selectedUser?._id}`,
        { message },
      );
      dispatch(setMessages([...messages, response?.data?.newMessage]));
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <form
      onSubmit={onSubmitHandler}
      className="border-t border-white/10 bg-black/20 p-4 backdrop-blur-xl"
    >
      <div className="flex items-center gap-3">
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          type="text"
          placeholder="Type Your Message"
          className="flex-1 rounded-2xl border border-white/10 bg-white/10 px-5 py-4 text-sm text-white outline-none
        placeholder:text-gray-400
        focus:border-indigo-500"
        />

        <button
          type="submit"
          className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-white
        transition-all  hover:scale-105
        hover:bg-indigo-500"
        >
          <IoSend className="text-xl" />
        </button>
      </div>
    </form>
  );
};

export default SendInput;
