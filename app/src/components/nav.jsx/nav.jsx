import React from "react";
import './nav.css'
import myimg2 from '../../assets/Screenshot (24).png'
import {Link} from 'react-router-dom'
const Nav=()=>{
    return(
        <>
         <div  className="nav">
                <img src={myimg2}alt=""  className="na"/>
                <span className="sp1">
                    <ul className="ul1">
                        <li><Link to='/' className="a">Home</Link></li>
                        <li><Link to="/about" className="a">About</Link></li>
                        <li>< Link to="/work"  className="a">Work</Link></li>
                        <li><Link  to="service" className="a">Service</Link></li>
                        <li><Link to="testimonial" className="a">Testimonial</Link></li>
                        <li><Link to="blog" className="a">Blog</Link></li>
                        <li><Link to="contact"className="a">Contact</Link></li>
                    </ul>
                </span>
                <button className="bt1">let's Talk</button>
        
            </div>
        </>
    )
}
export default Nav;