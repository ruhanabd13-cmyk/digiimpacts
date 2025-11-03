
import { Routes , Route } from "react-router-dom";
import Nav from "./components/nav.jsx/nav";
import Home from "./components/home/home";
import About from "./components/about/about";
import Work from "./components/work/work";
import Service from "./components/service/service";
import Test from "./components/testimonial/testimonial";
import Blog from "./components/blog/blog";
import Contact from "./components/contact/contact";



function App() {
  

  return (
    <>
 <Nav/>
 <Routes>
  <Route path='/' element={<Home/>}></Route>
  <Route path='/about' element={<About/>}></Route>
  <Route path='/work' element={<Work/>}></Route>
  <Route path='/service' element={<Service/>}></Route>
  <Route path='/testimonial' element={<Test/>}></Route>
  <Route path='/blog' element={<Blog/>}></Route>
   <Route path='/contact' element={<Contact/>}></Route>
 </Routes>









    </> // app fragments
  )
}


export default App;

