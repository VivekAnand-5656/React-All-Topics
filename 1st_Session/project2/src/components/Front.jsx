import './Front.css';
import photo from '../images/download.jpeg';

function Front(){
    return <div className='lnd'>
        <div className='left'>
            <h1>Discover the latest trends, exclusive deals, and everything you love—all in one place.</h1>
            <p>Discover the latest trends, exclusive deals, and everything you love—all in one place. Shop smarter, live better, and enjoy a seamless shopping experience.</p>
        </div>
        <div className='right'>
            <img src={photo} alt="" />
        </div>
    </div>
}

export default Front;