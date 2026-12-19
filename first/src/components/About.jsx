import React from 'react'
import { Link, Outlet } from 'react-router-dom'
const About = () => {
    return (
        <div className='about-main'>
            <div className="left">
                <div>
                    <Link to='jatin'>About jatin</Link>
                </div>
                <div>
                    <Link to='priya'>About priya</Link>
                </div>
                <div>
                    <Link to='rupali'>About rupali</Link>
                </div>

            </div>
            <div className="right">
                <Outlet />
            </div>

        </div>
    )
}

export default About