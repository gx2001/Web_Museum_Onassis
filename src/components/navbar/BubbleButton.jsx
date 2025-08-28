import React from 'react';
import {NavLink} from "react-router-dom";

function BubbleButton({icon, targetlink, className, children, onClick}) {
    return (
        <NavLink
            className={`group relative w-[75px] h-[75px] rounded-full flex items-center justify-center 
                       bg-white/90 backdrop-blur-sm shadow-lg hover:shadow-xl
                       border border-gray-200/50 hover:border-gray-300/70
                       transform transition-all duration-300 ease-out
                       hover:scale-110 hover:-translate-y-1
                       active:scale-105 active:translate-y-0
                       ${className || ''}`}
            to={targetlink}
            onClick={onClick}
        >
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-50 to-indigo-100
                           opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>

            <span className="relative z-10 inline-flex items-center justify-center w-full h-full rounded-full flex-col
                           group-hover:text-blue-600 transition-colors duration-300">
                <div className="relative">
                    <img
                        src={icon}
                        alt=""
                        className="w-10 h-10 object-contain rounded-full
                                 drop-shadow-sm group-hover:drop-shadow-md
                                 transition-all duration-300
                                 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 rounded-full bg-blue-400/20 blur-md
                                   opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"/>
                </div>

                <div className="text-xs font-medium text-gray-700 group-hover:text-blue-600
                               transition-colors duration-300 mt-1">
                    {children}
                </div>
            </span>

            <div className="absolute inset-0 rounded-full bg-blue-500/10 scale-0
                           group-active:scale-100 group-active:animate-ping transition-transform duration-200"/>
        </NavLink>
    );
}

export default BubbleButton;