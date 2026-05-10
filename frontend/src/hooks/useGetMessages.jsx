import React, { useEffect } from "react";
import axiosConfig from "../api/axiosInstance";
import { useSelector, useDispatch } from "react-redux";
import { setMessages } from "../redux/messageSlice";

const useGetMessages = () => {
  const { selectedUser } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const response = await axiosConfig.get(
          `/api/v1/message/${selectedUser?._id}`,
        );
        dispatch(setMessages(response.data));
      } catch (error) {
        console.log(error);
      }
    };
    fetchMessages();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[selectedUser?._id,setMessages]);
};

export default useGetMessages
