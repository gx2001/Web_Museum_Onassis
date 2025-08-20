import React from 'react';
import {NavLink} from "react-router-dom";

function BubbleButton({icon, targetlink, className, children, onClick}) {
    return (
        <NavLink
            className={`opacity-85 toggle-button w-[75px] h-[75px] rounded-full  flex items-center justify-center shadow-2xl border-2 transition-transform duration-200 active:scale-110 ${className || 'bg-white'}`}
            to={targetlink}
            onClick={onClick}
        >
            <span className="inline-flex items-center justify-center w-full h-full rounded-full flex-col">
                <img src={icon} alt="" className="w-10 h-10 object-contain rounded-full"/>
                {children}
            </span>
        </NavLink>
    );
}

export default BubbleButton;