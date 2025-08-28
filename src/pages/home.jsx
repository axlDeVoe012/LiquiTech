import React from "react";
import "../index.css";
import HomeImage from "../assets/fleet.png"
import Logo from "../assets/logo.png"
import { useNavigate } from "react-router-dom";

export default function Home(){

    const navigate = useNavigate();

    const handleNavigation = (e) => {
        e.preventDefault();
        navigate("/login");
    }

    return(
        <>
        <div className="rounder-xl min-h-screen items-center" style={{ backgroundImage: `url(${HomeImage})`, backgroundSize:'cover', backgroundPosition: 'center' }}>
           <div className="bg-transparent flex justify-center px-6 py-4 p-5">
                <div className="flex flex-col justify-center items-center">
                    <img src={Logo} className="w-3xl h-3xl"/>
                    <button onClick={handleNavigation} className="bg-[#EC3D24] dark:text-white w-36 h-10 font-mono rounded-4xl text-2xl text-center hover:bg-[#4338CA]">Login</button>
                </div>
           </div>
        </div>
        
        </>
    );
}
