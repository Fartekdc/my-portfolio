import React from 'react'
import './About.css'
import aboutImg from '../../assets/logo-removebg-preview.png'

const About = () => {
  return (
    <div className='about' id='about'>
        <div className="about-title">
            <h1>About me</h1>
           
        </div>
        <div className="about-section">
            <div className="about-left">
                 <img src={aboutImg} alt="" />
            </div>
            <div className="about-right">
                <div className="about-para">
                    <p>I am a certified fullstack developer with few years of experience. Throughout my career i've collaborated with some teams and contributed to multiple projects</p>
                    <p>my passion for fullstack developer is not only dedicated to my entensive experience but also to the enthusiasm and dedication i bring to each project</p>
                </div>
                <div className="about-skills">
                    <div className="about-skill"><p>HTML & CSS </p><hr style={{width: "50%"}}/></div>
                    <div className="about-skill"><p>React Js </p><hr style={{width: "70%"}}/></div>
                    <div className="about-skill"><p>Javascript </p><hr style={{width: "60%"}}/></div>
                    <div className="about-skill"><p>Node Js </p><hr style={{width: "50%"}}/></div>
                </div>
            </div>
        </div>
        <div className="achievements">
            <div className="achievement">
                <h1>2+</h1>
                <p>YEARS OF EXPERIENCE</p>
            </div>
            <hr />
            <div className="achievement">
                <h1>10+</h1>
                <p>PROJECT COMPLETED</p>
            </div>
        </div>
    </div>
  )
}

export default About