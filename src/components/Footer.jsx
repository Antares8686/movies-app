import React from 'react'
import { FaFacebookSquare } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { FaXTwitter } from "react-icons/fa6";
import { IoLogoYoutube } from "react-icons/io";
import { Link } from 'react-router-dom';


export default function Footer() {
  const socialMedia = [
    {
      name: "Facebook",
      icon: <FaFacebookSquare color='blue'/>,
      URL: "https://www.facebook.com",
    },
    {
      name: "Instagram",
      icon: <AiFillInstagram  color='#fa05fa'/>,
      URL: "https://www.instagram.com",
    },
    {
      name: "Twitter",
      icon: <FaXTwitter  color='black'/>,
      URL: "https://www.twitter.com",
    },
    {
      name: "Youtube",
      icon: <IoLogoYoutube color='red' />,
      URL: "https://www.youtube.com",
    },
  ];

  const supportLink =[
    {
      name:"fdib1986@gmail.com",
      value:"mailto:fdib1986@gmail.com",
    },
        {
      name:"+961-79-112-386",
      value:"tel:+961-79-112-386",
    },
        {
      name:"Adresse: North-Lebanon",
      value:"Lebanon",
    }
  ]
  return (
    <div className='bg-(--color-surface) flex flex-col-reverse gap-2 items-center justify-around w-full h-20 p-3'>
        <div className={`flex items-center gap-2`}>
          {socialMedia.map((app) =>(
            <Link 
              to={app.URL} 
              key={app.name}
              target='_blank' 
              className={`text-3xl`}>
              {app.icon}
            </Link>
          ))
        }
        </div>
        <div className={`flex items-center gap-4`}>
          {supportLink.map((link) => (
            <Link
            to={link.value}
            key={link.name}
            className={`text-(--color-links)
                        text-[15px] rounded-xl 
                        bg-(--color-search) p-1`}>
              {link.name}
            </Link>
          ))}
        </div>
    </div>
  )
}
