import Links from '../../Reusables/Links'
import Socials from '../../Reusables/Socials'
import './Footer.css'
import { contactLinks, navbarLinks } from '../../Utils/Constants.js'
import { FaPaperPlane } from 'react-icons/fa'

const Footer = () => {
    return (
        <footer>

            <div className="wrapper">
                <div className='flex between border-btm p-block-2 gap-4'>
                    <h2>Let's <span className='yellow-text'>Connect</span></h2>
                    <a href="#" className="btn self-end">Hire Me Now</a>
                </div>

                <div className="p-block-7 flex flex-start gap-4">
                    <div className="footer-wrapper">
                        <a href="#" className="logo">
                            <span>P</span> Debnath.
                        </a>

                        <p className='mt-2'>
                            I am a Full Stack Developer with almost 3 years of experience, working on various domains. I'd love to collaborate with you for a common goal.
                        </p>

                        <Socials colorInverseClass="yellow-inverse" marginTop="mt-2" />
                    </div>

                    <ul className="footer-wrapper">
                        <li>
                            <h6>Navigation</h6>
                        </li>

                        <Links linkArray={navbarLinks} liStyles="mt-2"/>
                    </ul>

                    <ul className="footer-wrapper">
                        <li>
                            <h6>Contact</h6>
                        </li>

                        <Links linkArray={contactLinks} liStyles="mt-2"/>
                    </ul>

                    <div className="footer-wrapper">
                        <h6>Get the latest information</h6>
                        <div className='footer-input mt-2 flex stretch'>
                            <input type="email" autoComplete='off' placeholder='Email here' className='email-field' />
                            <button className='input-btn'>
                                <FaPaperPlane/>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            <div className='copyright'>
                <div className="wrapper flex between">
                    <p>Copyright &copy; Pradeep. All Rights Reserved</p>
                    <p>User Terms & Conditions | Privacy Policy</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer