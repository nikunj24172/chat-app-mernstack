import React, { useState } from "react";
import { BiSearchAlt2 } from "react-icons/bi";
import OtherUsers from "./OtherUsers";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  setAuthUser,
  setOtherUsers,
  setSelectedUser,
} from "../redux/userSlice";
import axiosConfig from "../api/axiosInstance";
import { setMessages } from "../redux/messageSlice";
import { BiMenu, BiX } from "react-icons/bi";

const SideBar = ({ openSidebar, setOpenSidebar }) => {
  const [search, setSearch] = useState("");
  const { otherUsers } = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    try {
      const response = await axiosConfig.post("/api/v1/user/logout");
      navigate("/login");
      toast.success(response?.data?.message);
      dispatch(setAuthUser(null));
      dispatch(setMessages(null));
      dispatch(setOtherUsers(null));
      dispatch(setSelectedUser(null));
    } catch (error) {
      console.log(error);
    }
  };

  const searchSubmitHandler = (e) => {
    e.preventDefault();
    const conversationUser = otherUsers?.find((user) =>
      user.fullName.toLowerCase().includes(search.toLowerCase()),
    );

    if (conversationUser) {
      dispatch(setOtherUsers([conversationUser]));
    } else {
      toast.error("User not found!");
    }
  };
  return (
    <>
      <div
        className="fixed left-0 top-0 z-40 flex w-full items-center
          justify-between  border-b
          border-white/10
          bg-[#030712]/90 px-4
          py-4
          backdrop-blur-xl
          md:hidden"
      >
        <h1 className="text-xl font-black tracking-tight text-white">Chats</h1>

        <button onClick={() => setOpenSidebar(true)}>
          <BiMenu />
        </button>
      </div>

      {openSidebar && (
        <div
          onClick={() => setOpenSidebar(false)}
          className="
            fixed
            inset-0
            z-40
            bg-black/60
            backdrop-blur-sm
            md:hidden
          "
        />
      )}

      <div
        className={`fixed
          left-0
          top-0
          z-50 flex
          h-full
          w-[320px] 
          flex-col  overflow-hidden
          border-r
          border-white/10  bg-[#030712]
          transition-transform
          duration-300 ${
            openSidebar ? "translate-x-0" : "-translate-x-full"
          }  md:relative
          md:flex  md:w-[360px]
          md:translate-x-0`}
      >
        <div
          className=" absolute
            left-[-100px]
            top-[-100px]  h-[220px]
            w-[220px]
            rounded-full
            bg-indigo-500/20
            blur-3xl"
        />

        <div className="relative z-10 border-b border-white/10 p-5">
          <div className="mb-5 flex items-center justify-between">
            <h1 className="text-2xl font-black tracking-tight text-white">Chats</h1>
             <button
              onClick={() => setOpenSidebar(false)}
              className="md:hidden"
            >
              <BiX className="text-3xl text-white" />
            </button>
          </div>

          <form className="relative" onSubmit={searchSubmitHandler}>
            <input  placeholder="Search users..." className=" w-full
                rounded-2xl
                border border-white/10
                bg-white/5 py-3
                pl-12
                pr-4 text-sm
                text-white outline-none
                backdrop-blur-xl
                placeholder:text-gray-500
                focus:border-indigo-500 focus:ring-2
                focus:ring-indigo-500/30"/> 

                <button type="submit">
                  <BiSearchAlt2 className="
                  absolute
                  left-4
                  top-1/2
                  -translate-y-1/2
                  text-xl
                  text-gray-400
                "/>
                </button>
          </form>
        </div>

        <div className="relative z-10 flex-1 overflow-y-auto px-3 py-4">
          <div className="
              rounded-3xl
              border
              border-white/10
              bg-white/5
              p-2
              backdrop-blur-xl
            ">
              <OtherUsers setOpenSidebar={setOpenSidebar}/>
            </div>
        </div>

        <div className="relative z-10 border-t border-white/10 p-4">
          <button   onClick={logoutHandler} className="w-full rounded-2xl
              border border-red-500/20
              bg-red-500/10  py-3
              font-semibold 
              text-red-400
              transition-all duration-300
              hover:bg-red-500
              hover:text-white
              hover:shadow-lg hover:shadow-red-500/20">Logout</button>
        </div>
      </div>
    </>
  );
};

export default SideBar;
