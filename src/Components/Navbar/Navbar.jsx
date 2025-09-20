import React, { useState } from 'react'
import './Navbar.css';
import Logo from '../../assets/logo-fartek-removebg-preview.png';
import { Minus, Menu, X } from 'lucide-react';
import AnchorLink from 'react-anchor-link-smooth-scroll'
import { useRef } from 'react';

const Navbar = () => {

    const [menu,setMenu] = useState("home")
    const menuRef = useRef()
    const openMenu = ()=>{
      menuRef.current.style.right="0";
    }
    const closeMenu = ()=>{
      menuRef.current.style.right="-350px";
    }

  return (
    <div className='navbar'>
        <img src={Logo} alt="" />
        <Menu className='nav-mob-open' onClick={openMenu}/>
        <ul ref={menuRef} className="nav-menu">
          <X className='nav-mob-close' onClick={closeMenu}/>
            <li><AnchorLink className="anchor-link"  href='#home'><p onClick={()=>setMenu("home")}>Home</p></AnchorLink>{menu=== "home"?<Minus className='icon'/>:<></>}</li>
            <li><AnchorLink className="anchor-link" offset={50} href='#about'><p onClick={()=>setMenu("about")}>About Me</p></AnchorLink>{menu=== "about"?<Minus/>:<></>}</li>
            <li><AnchorLink className="anchor-link" offset={50} href='#services'><p onClick={()=>setMenu("services")}>Services</p></AnchorLink>{menu=== "services"?<Minus/>:<></>}</li>
            <li><AnchorLink className="anchor-link" offset={50} href='#mywork'><p onClick={()=>setMenu("work")}>Portfolio</p></AnchorLink>{menu=== "work"?<Minus/>:<></>}</li>
            <li><AnchorLink className="anchor-link" offset={50} href='#contact'><p onClick={()=>setMenu("contact")}>Contact</p></AnchorLink>{menu=== "contact"?<Minus/>:<></>}</li>
        </ul>
       <div className="nav-connect"> <AnchorLink className="anchor-link" offset={50} href='#contact'>Connect with me</AnchorLink></div>
    </div>
  )
}

export default Navbar