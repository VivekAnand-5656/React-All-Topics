import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Navbar from './components/Navbar.jsx';
import Cards from './components/Card.jsx';
import Tag from './components/Tags.jsx';
import Footer from './components/Footer.jsx';
import Front from './components/Front.jsx';

createRoot(document.getElementById('navbar')).render(
  <Navbar/> 
)
createRoot(document.getElementById('land')).render(
  <Front/> 
)
createRoot(document.getElementById('c-box')).render(

  <>
  <Cards pics="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRis2HWV-AE1L1H16jMC2aqqKxvH6CFtqr0Gloq6XEDqE4Dm4d5Jh21GoouDv3DA6Rx1VE&usqp=CAU"/>
  <Cards pics="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRksLExYHJPlgHYOcPKPXOZglTPRdFYnBS_AQ&s"/>
  <Cards pics="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTLQSRjpkKTEr9UFSXZ9M3V_pfGt1SHgkxalQ&s"/>
  <Cards pics="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs25ysca9MAU0bwHA-3yT3iluiQnDfgw749w&s"/>
  <Cards pics="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQw0smui0EnJDg1k9IkAuONCD2mnEJ10CMaDA&s"/>
  <Cards pics="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0gg5fdLA-gq3h62xI_eaNSRTFILnKRMjB6w&s"/>
  <Cards pics="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzRVP8263F2ODpmSvhF9vFTwUTnL8ZQUkOBA&s"/>
  </>
)
createRoot(document.getElementById('ftr')).render(
  <Footer/>
)
