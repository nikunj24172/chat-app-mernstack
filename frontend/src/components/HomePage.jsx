import React from 'react';
import SideBar from './SideBar';
import MessageContainer from './MessageContainer';


const HomePage = () =>{
    return(
        <div className='h-screen w-full p-2 sm:p-4'>
            <div className="mx-auto flex h-full max-w-7xl overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl">
            <SideBar/>
            <MessageContainer/>
            </div>
        </div>
    )
}

export default HomePage;