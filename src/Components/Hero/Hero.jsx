import React from 'react'
import './Hero.css'
import darkArrow from '../../assets/dark-arrow.png'

const Hero = () => {
    return (
        <div className='hero conatiner'>
            <div className="hero-text">
                <h1>We Ensure better edcucation for better world</h1>
                <p>Our Cuting-edge curriculum is design to empower students
                    with the knowlegde, skill, and experiences needed to excel in
                    the dynamic field of education
                </p>

                <button className='btn'>
                    Explore more
                    <img src={darkArrow} alt="Arrow icon" />
                </button>
            </div>
        </div>
    )
}

export default Hero