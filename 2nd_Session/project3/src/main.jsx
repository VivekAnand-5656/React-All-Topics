import food1 from "./Images/margpizza.jpg";
import food2 from "./Images/paperoni.png";
import food3 from "./Images/peppypaneer.png";
import food4 from "./Images/Napo.png";
import food5 from "./Images/sicilian.png";
import food6 from "./Images/detroit.png";


import { createRoot } from 'react-dom/client'
import './index.css' 
import Navbar from './components/Navbar.jsx'; 
import Hero from './components/Boss.jsx';
import Sec from './components/Sec.jsx';
import Card from './components/Card.jsx';
import Chef from './components/Chef.jsx';
import Booking from './components/Booking.jsx';
import Footer from './components/Footer.jsx';

createRoot(document.getElementById('navbar')).render(
  <Navbar/>
)
createRoot(document.getElementById('hero')).render(
  <>
    <Hero/>
  </>
)
createRoot(document.getElementById("up")).render(
  <>
    <Sec/> 
  </>
)
createRoot(document.getElementById("down")).render( 
  <>  
  <Card text="Pizza Margerita" img={food1} /> 
  <Card text="Classic Papperoni" img={food2}/> 
  <Card text="Peppy Paneer" img={food3} /> 
  <Card text="Neapolitan Pizza" img={food4} /> 
  <Card text="Sicilian Pizza" img={food5} /> 
  <Card text="Detroit Pizza" img={food6} /> 
  </>
)

createRoot(document.getElementById("chef")).render(
  <>
    <Chef/>
  </>
) 
createRoot(document.getElementById("book")).render(
  <>
    <Booking/>
  </>
) 
createRoot(document.getElementById("footer")).render(
  <>
    <Footer/>
  </>
) 