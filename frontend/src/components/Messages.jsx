import React from 'react';
import Message from './Message';
import useGetMessages from '../hooks/useGetMessages';
import { useSelector } from 'react-redux';
import useGetRealTimeMessage from '../hooks/useGetRealTimeMessages';


const Messages = () =>{
    useGetMessages();
    useGetRealTimeMessage();
        const { messages } = useSelector(store => store.message);

    return(
        <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-8">
           {messages && messages?.map((message)=>{
            return(
                <Message key={message._id} message={message}/>
            )
           })}
        </div>
    )
}

export default Messages