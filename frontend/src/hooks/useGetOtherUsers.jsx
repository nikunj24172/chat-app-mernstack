import React,{ useEffect } from "react";
import axiosConfig from "../api/axiosInstance";
import { useDispatch } from "react-redux";
import { setOtherUsers } from "../redux/userSlice";


const useGetOtherUsers = ()=>{
    const dispatch = useDispatch();

    useEffect(()=>{
        const fetchOtherUsers =async() =>{
            try {
                const response = await axiosConfig.get(`/api/v1/user/users`);
                dispatch(setOtherUsers(response.data))
            } catch (error) {
                console.log(error);
            }
        }
        fetchOtherUsers();
    },[])
}
export default useGetOtherUsers