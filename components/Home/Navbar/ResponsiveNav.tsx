// components/ResponsiveNav.tsx

"use client";
import React, { useState } from "react";
import Nav from "./Nav"; // Adjust path as needed
import MobileNav from "./MobileNav"; // Adjust path as needed

const ResponsiveNav = () => {
    const [ShowNav, SetShowNav] = useState(false);

    // Handlers to control the state
    const OpenNavhandler = () => SetShowNav(true);
    const CloseNavhandler = () => SetShowNav(false);
    
    return (
        <div>
            {/* Renders the main fixed header and passes the open handler */}
            <Nav openNav={OpenNavhandler} />
            
            {/* Renders the sliding mobile menu and passes the state/close handler */}
            <MobileNav showNav={ShowNav} closeNav={CloseNavhandler} />
        </div>
    );
};

export default ResponsiveNav;