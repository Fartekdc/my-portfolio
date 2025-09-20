import React from 'react'
import './Hero.css'
import heroImg from '../../assets/fartek-prof.jpg'
import AnchorLink from 'react-anchor-link-smooth-scroll'

const Hero = () => {
  return (
    <div className='hero' id='home'>
        <img src={heroImg} alt="" />
        <h1><span>I'm Lawal Farouq,</span> FullStack Developer Based In Nigeria.</h1>
        <p>I'm an aspiring fullstack developer from Lagos, Nigeria with few years of experience</p>
        <div className="hero-action">
            <div className="hero-connect"><AnchorLink className="anchor-link" offset={50} href='#contact'>Connect with me</AnchorLink></div>
            <div className="hero-resume">My reume</div>
        </div>
    </div>
  )
}

export default Hero