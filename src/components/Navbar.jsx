import React, { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../assets/icons8-popcorn-48.png'
import { GiHamburgerMenu } from "react-icons/gi";
import { VscChromeClose } from "react-icons/vsc";
import { CiSearch } from "react-icons/ci";

import NavLink from './NavLink';


export default function Navbar() {

      //state for witch link is active..
      const[isOpen, setIsOpen] = useState(false); 
      const[search, setSearch] = useState("");
      const location = useLocation();

      useEffect(() =>{
        const handleResise = () =>{
          if(window.innerWidth >= 768){
            setIsOpen(false);
          }
        };

        window.addEventListener("resize", handleResise);

        return () => window.removeEventListener("resize", handleResise);
      }, []);

      //table of object..Links of pages
      const Links =[
        {
            name:"Movies",
            path:"/",
        },
        {
            name:"TVshow",
            path:"/tvshow",
        },
        {
            name:"Genres",
            path:"/genres",
        },
    ];
  return (
    <div className={`relative flex items-center justify-between
                    bg-(--color-surface) rounded mb-4`}
    >

        <div className={`flex items-center justify-around gap-5 p-3`}>
          <img src={logo} />
          <Link to={"/"} className={`font-desas text-3xl text-(--color-logo)`}
          >MoviMe
          </Link>
        </div>


        <div className={`md:flex hidden justify-around gap-10`}>
    
    
    {/*Search*/}
          <div className='md:flex hidden w-full items-center justify-between gap-4'>
            <input 
              type="search" 
              value={search} 
              onChange={(e) => setSearch(e.target.value)}
              className={`bg-(--color-white) text-xl p-2 px-4 
                          rounded-xl border-none outline-0
                          w-80`}
              placeholder='Search By Name...'
            />
            <button 
              className='text-(--color-links) p-2 w-20 
                         hover:bg-(--color-links) 
                         hover:text-(--color-white) 
                         hover:rounded-xl
                         hover:transition-all duration-1000 ease-in-out'
            >Go</button>
          </div>
        
    {/*desktop resulotion screen*/}
          <nav className={`flex items-center justify-around gap-5 list-none p-2 mr-5`}>
            {Links.map((link) => (
              <NavLink 
                key={link.path} 
                link={link} 
                location={location} 
              />
            ))}
          </nav>
        </div>


               {/*Mobile buttons*/}
        <button 
          className={`md:hidden cursor-pointer`} 
          onClick={() => setIsOpen(!isOpen)}
          >
          {isOpen ? (
            <VscChromeClose className='text-2xl mr-5' />
          ) : (
            <GiHamburgerMenu className='text-2xl mr-5' />
          )}
        </button>

{/*Mobile screen*/}   
        <nav 
          className={`absolute invisible opacity-0 top-[100%] w-full
                      flex flex-col justify-center items-center 
                      p-2 gap-4 z-20 
                      transition-all ease-in duration-400
                      ${isOpen ?
                        "visible opacity-100 top-0 overflow-hidden " : ""
                      }`
                    }
        >
        <div className='md:flex  items-center'>
          <input 
            type="search" 
            value={search} 
            onChange={(e) => setSearch(e.target.value)}
            className={`bg-(--color-search) text-2xl px-2
                        rounded-xl border-none outline-0
                        w-ful`}
            placeholder='Search By Name...'
          />
          <input 
            type="submit" 
            value=">>>" 
            className='text-xl text-(--color-hover) ml-3 rounded ' 
          />
        </div>

            {Links.map((link) => (
              <NavLink 
                key={link.path} 
                link={link} 
                location={location}
                isMobileLink={true}
                setIsOpen={setIsOpen}  
              />
            ))}
        </nav>
    </div>
  )
}
