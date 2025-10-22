import React from 'react'
import { Link } from 'react-router-dom'

export default function NavLink({link , location, isMobileLink, setIsOpen}) {
  return (
    <Link to={link.path} 
      className={`hover:bg-(--color-hover)
                    transition-all duration-1000 
                    ease-in-out p-2 hover:rounded-xl
                hover:text-(--color-white) ${
        location.pathname === link.path 
          ? "text-(--color-visited)" 
          : "text-(--color-links)"
      }`}
      onClick={() => {
        isMobileLink ? setIsOpen(false) : null
      }}
    >
    {link.name}
    </Link>
  )
}
