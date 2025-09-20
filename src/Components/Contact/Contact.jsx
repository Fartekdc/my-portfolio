import React from 'react'
import './Contact.css'
import theme_pattern from '../../assets/logo-cube-removebg-preview.png'
import { MailPlus, MapPin, Phone } from 'lucide-react';

const Contact = () => {

    const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "d0ff24fa-a21e-48c8-8fc9-5c6ad7219e0f");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      alert(res.message);
    }
  };
  return (
    <div className='contact' id='contact'>
        <div className="contact-title">
            <h1>Get in touch</h1>
            <img src={theme_pattern} alt="" />
        </div>
        <div className="contact-section">
            <div className="contact-left">
                <h1>Let's talk</h1>
                <p>i'm currently available tp take projects, so feel free to send me a message about anything that you want me to work on, You can contact me anytime.</p>
                <div className="contact-details">
                    <div className="contact-detail">
                       <MailPlus className='icon'/> <p>farouqlawal06@gmail.com</p>
                    </div>
                    <div className="contact-detail">
                        <MapPin className='icon'/> <p>Lagos, Nigeria</p>
                    </div>
                    <div className="contact-detail">
                        <Phone className='icon'/> <p>+234-814-179-5759</p>
                    </div>
                </div>
            </div> 
            <form onSubmit={onSubmit} className="contact-right">
                <label htmlFor="">Your Name</label>
                <input type="text" placeholder='Enter your name' name='name'/>
                <label htmlFor="">Your Email</label>
                <input type="text" placeholder='Enter your email' name='email'/>
                <label htmlFor="">Write your message here</label>
                <textarea name="message" rows='8' placeholder='Enter your message'></textarea>
                <button type='submit' className="contact-submit">Submit now</button>
            </form>
        </div>
    </div>
  )
}

export default Contact