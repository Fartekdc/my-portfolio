import React from 'react'
import './Service.css'
import Theme_pattern from '../../assets/logo-cube-removebg-preview.png'
import Services_data from '../../assets/Services_data'
import { ArrowRight } from 'lucide-react'

const Service = () => {
  return (
    <div className='services' id='services'>
        <div className="services-title">
            <h1>My Services</h1>
            <img src={Theme_pattern} alt="" />
        </div>
        <div className="services-container">
            {Services_data.map((service,index)=>{
                return <div key={index} className="services-format">
                    <h3>{service.s_no}</h3>
                    <h2>{service.s_name}</h2>
                    <p>{service.s_desc}</p>
                    <div className="services-readmore">
                        <p>Read more</p>
                        <ArrowRight className='icon'/>
                    </div>
                </div>
            })}
        </div>
    </div>
  )
}

export default Service