import react from "react"
import './home.css'
import myimg2 from '../../assets/Screenshot (24).png'
import myimg3 from '../../assets/Screenshot (26).png'
import About from '../about/about'
import Work from "../work/work"
import Service from "../service/service"
import Test from "../testimonial/testimonial"
import Blog from "../blog/blog"
import Contact from "../contact/contact"


const Home  = ()=>{
    

return(

    <>
    
   
    <div className="hparent">
        <div className="hbx1">
            <h3 className="hh5">
                Currently available for freelance <br />worldwide

            </h3>
            <div className="hline"></div>
            <h1 className="hh2">Creative Visual <br /> <span className="hsp2">Designer</span></h1>

 
        </div>
        <div>
            <img src={myimg3} alt="" className="himg3" />
        </div>

    </div>
    <About/>
    <Work/>
    <Service/>
    <Test/>
    <Blog/>
    <Contact/>
    </>
)


}

export default Home;