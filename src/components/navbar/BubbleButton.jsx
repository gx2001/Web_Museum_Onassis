import React from 'react';
import {NavLink} from "react-router-dom";

function BubbleButton({icon, targetlink, children, onClick}) {
    return (
        <NavLink
            className="toggle-button w-[75px] h-[75px] rounded-full bg-[#8a0000] flex items-center justify-center shadow-2xl border-2 transition-transform duration-200 active:scale-110"
            to={targetlink}
            onClick={onClick}
        >
            <span className="inline-flex items-center justify-center w-full h-full rounded-full bg-white flex-col">
                <img src={icon} alt="" className="w-10 h-10 object-contain rounded-full"/>
                {children}
            </span>
        </NavLink>
    );
}

export default BubbleButton;