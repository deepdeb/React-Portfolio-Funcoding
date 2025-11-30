import { FaFacebookF, FaInstagram, FaLinkedinIn, FaPinterestP } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'

const Socials = (prop) => {
    return (
        <div className={`flex gap-1 ${prop.marginTop} socials`}>
            <a href="#" className={`icon-container ${prop.colorInverseClass}`}>
                <FaFacebookF />
            </a>
            <a href="#" className={`icon-container ${prop.colorInverseClass}`}>
                <FaXTwitter />
            </a>
            <a href="#" className={`icon-container ${prop.colorInverseClass}`}>
                <FaPinterestP />
            </a>
            <a href="#" className={`icon-container ${prop.colorInverseClass}`}>
                <FaInstagram />
            </a>
            <a href="#" className={`icon-container ${prop.colorInverseClass}`}>
                <FaLinkedinIn />
            </a>
        </div>
    )
}

export default Socials