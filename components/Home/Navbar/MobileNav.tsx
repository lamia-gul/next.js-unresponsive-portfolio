// components/MobileNav.tsx - UPDATED

import { NavLinks } from "@/constant/constant";
import Link from "next/link";
import React from "react";
import { CgClose } from "react-icons/cg";
import { FaCode } from "react-icons/fa";

interface Props {
    showNav: boolean;
    closeNav: () => void;
}

const MobileNav = ({closeNav, showNav}:Props) => {
    const navOpen = showNav ? "translate-x-0" : "translate-x-[-100%]"; 
    
    return (
        <div>
            {/* Overlay: Black, semi-transparent background */}
            <div 
                className={`fixed inset-0 ${navOpen} transform transition-all left-0 duration-500 z-[100002] bg-black opacity-70 w-full h-screen`}
                onClick={closeNav}
            ></div>

            {/* Sidebar Menu Container - Uses a dark teal/cyan background color: bg-teal-800 */}
            <div className={`text-white ${navOpen} fixed flex flex-col items-start h-full transform transition-all duration-500 delay-300 w-[70%] sm:w-[50%] md:w-[40%] bg-teal-800 space-y-6 z-[100050] left-0 px-8 py-4`}>
                
                {/* Logo/Icon at the top-left of the sidebar */}
                <div className="flex items-center space-x-2 mt-4">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                        <FaCode className="w-5 h-5 text-black" />
                    </div>
                </div>

                {/* Nav Links List */}
                <div className="flex flex-col space-y-8 mt-10 w-full">
                    {NavLinks.map((link) => {
                        return (
                        <Link key={link.id} href={link.url} onClick={closeNav}> 
                            {/* Link text with an underline border */}
                            <p className="text-white text-xl pb-1 border-b-[1.5px] border-white sm:text-[24px] hover:text-cyan-300 transition-colors">
                                {link.label}
                            </p>
                        </Link>
                        );
                    })}
                </div>

                {/* Close Button (`CgClose` icon) */}
                <CgClose 
                onClick={closeNav}
                className="absolute top-4 right-4 sm:w-8 sm:h-8 w-6 h-6 cursor-pointer text-white" />
            </div>
            
        </div>
    )
};

export default MobileNav;