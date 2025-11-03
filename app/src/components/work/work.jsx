import './work.css'
import myimg from '../../assets/Screenshot (22).png'
import myimg1 from '../../assets/Screenshot (23).png'


const Work = () => {
    return (
        <><div className='wbackgroundclr'>
            <h1 className='whone'>
                <span>Look at my portfolio and give me</span>
                <span>your feedback</span>
            </h1>
            <div className='wimgs'>
                <div className='wimgbx1'>
                    <img src={myimg} alt="" className='wpic1' />
                    <h4 className='whfour'>Product Design</h4>
                    <h2 className='whtwo'>BRAND IDENTITY AND MOTION DESIGN</h2>

                </div>
                <div className='wimgbx2'>
                    <img src={myimg1} alt="" className='wpic2' />
                    <h4 className='whfour'>CREATIVE</h4>
                    <h2 className='whtwo'>PAPERS AND BOOK COVER DESIGNS</h2>
                </div>
            </div>
             <div className='wimgs'>
                <div className='wimgbx1'>
                    <img src={myimg} alt="" className='wpic1' />
                    <h4 className='whfour'>Product Design</h4>
                    <h2 className='whtwo'>BRAND IDENTITY AND MOTION DESIGN</h2>

                </div>
                <div className='wimgbx2'>
                    <img src={myimg1} alt="" className='wpic2' />
                    <h4 className='whfour'>CREATIVE</h4>
                    <h2 className='whtwo'>PAPERS AND BOOK COVER DESIGNS</h2>
                </div>
            </div>
            <div className='wbtn1'>
            <button className='wbtn3'>CLICK MORE TO TALK</button>
            </div>
        </div>

        </>
    )
}
export default Work;