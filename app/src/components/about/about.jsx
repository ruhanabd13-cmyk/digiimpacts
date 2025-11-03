import './about.css'
import myimg from '../../assets/Screenshot (20).png'
import myimg1 from '../../assets/Screenshot (21).png'

const About = () => {
    return (
        <>
            <div className='abackground'>
                <h1 className='ahone'>
                    I'm David Matias, I'm a Brand & Webflow Designer, Currently <br /> residing in the lush Victoria Street London, Matias operates <br />globally and is ready to take on any design challenge.
                </h1>
                <div className='adiv2'>
                    <button className='abtn1'>About me</button>
                    <button className='abtn3'>Experience</button>
                    <button className='abtn3'>Education</button>
                    <button className='abtn4'>Skills</button>
                </div>

            </div>
            <div className='aparent'>
                <div className='achild1'>
                    <img src={myimg} alt="" className='aimg' />
                </div>
                <div className='achild2'>
                    <h1 className='ah11'>Personal Info</h1>
                    <h4 className='ah44'>Neque porro quisquam est, qui dolorem ipsum quia dolor sit consectetur, aliquam quaerats voluptatem. Ut enim ad minima veniam, exercitationem laboriosam, nisi ut aliquid ex ea autem velit esse quam nihil</h4>
                    <div className='arow'>
                        <div className='abx1'><h4>Email</h4> <h3>matis@gmail.com</h3></div>
                        <div className='abx1'><h4>Phone</h4> <h3>0000000000</h3></div>
                    </div>
                    <div className='arow'>
                        <div className='abx1'><h4>address</h4> <h3>Victoria street</h3></div>
                        <div className='abx1'><h4>Follow</h4> <img src={myimg1} alt="" className='img2'/></div>
                    </div>

                </div>
                
                    
                </div>

           
        </>
    )
}
export default About;