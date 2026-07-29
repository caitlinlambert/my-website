"use client";

import { useState } from "react";
import { ScrollFade } from "./scroll";

function Header() {
  const [showMenu, setShowMenu] = useState(false);
  const isVisible = ScrollFade();
  return (
    <header className="flex fixed top-0 inset-0 z-50 p-8">
      <nav className={`flex flex-col gap-2 font-title transition-transform duration-500 ease-in-out 
      ${ isVisible 
            ? 'translate-y-0' 
            : '-translate-y-full'
        }`}>
        <button onClick={() => setShowMenu((prev) => !prev)}>
          {!showMenu ? 
          (
            <svg width="50" height="50" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" className="fill-foreground hover:fill-midground hover:delay-150 hover:duration-300 hover:ease-in-out">
                <path d="M55.8662 24.1514H80L55.8486 40L80 55.8486H55.8486V80L40 55.8486L24.1514 80V55.8486H0L24.1514 40L0 24.1514H24.1514V0L40 24.1514H40.0166L55.8662 0V24.1514Z"/>
            </svg>
          ) :
          (
            <svg width="50" height="50" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" className="fill-midground">
                <path d="M55.8662 24.1514H80L55.8486 40L80 55.8486H55.8486V80L40 55.8486L24.1514 80V55.8486H0L24.1514 40L0 24.1514H24.1514V0L40 24.1514H40.0166L55.8662 0V24.1514Z"/>
            </svg>
          )} 
        </button>
        {showMenu && (
          <div className="flex flex-col gap-2 bg-background font-title text-m py-2 items-left">
            <a className="hover:text-midground bg-background" href="/">
              Home
            </a>
            <a className="hover:text-midground bg-background" href="/contact">
              Contact
            </a>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Header;