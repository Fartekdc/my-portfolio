import React from 'react'
import './Footer.css'
import footer_logo from '../../assets/logo-fartek-removebg-preview.png'
import { User } from 'lucide-react';

const Footer = () => {
  return (
    <div className='footer'>
        <div className="footer-top">
            <div className="footer-top-left">
                <img src={footer_logo} alt="" />
            </div>
            <div className="footer-top-right">
                <div className="footer-email-input">
                    <User/>
                    <input type="email" placeholder='Enter your email'/>
                </div>
                <div className="footer-subcribe">Subscibe</div>
            </div>
        </div>
        <hr />
        <div className="footer-bottom">
            <div className="footer-bottom-left">@ 2025 Lawal Farouq, All rights reserved</div>
            <div className="footer-bottom-right">
                <p>Terms of services</p>
                <p>Privacy policy</p>
                <p>Connect with me</p>
            </div>
        </div>
    </div>
  )
}

export default Footer