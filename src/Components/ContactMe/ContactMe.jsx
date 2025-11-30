import Socials from '../../Reusables/Socials'
import './ContactMe.css'

const ContactMe = () => {
    return (
        <section>
            <div className="wrapper p-block-9">
                <div className='text-center'>
                    <span className="sub-text overlay-text middle" datatype='Contact Me'> contact me</span>
                    <h2>Let's Talk For<span className="yellow-text"> Your <br /> Next Project</span></h2>
                </div>

                <div className='flex gap-5 mt-5 stretch'>
                    <form>
                        <div className="flex gap-2">
                            <div className='input-container'>
                                <label htmlFor="name">Name*</label>
                                <input type='text' name="name" id="name" required autoComplete='off' placeholder="Ex: John Doe" className='input-field' />
                            </div>
                            <div className='input-container'>
                                <label htmlFor="email">Email*</label>
                                <input type='text' name="email" id="email" required autoComplete='off' placeholder="example:gmail.com" className='input-field' />
                            </div>
                        </div>

                        <div className="flex gap-2 mt-1">
                            <div className='input-container'>
                                <label htmlFor="phone">Phone*</label>
                                <input type='tel' name="phone" id="phone" required autoComplete='off' placeholder="Enter Phone Number" className='input-field' />
                            </div>
                            <div className='input-container'>
                                <label htmlFor="interest">I'm interested in*</label> <br />
                                <select name="interest" id="interest" defaultValue="Select" className='input-field select'>
                                    <option disabled value="Select">Select</option>
                                    <option value="WebsiteDesign">Website Design</option>
                                    <option value="FrontendDev">Frontend Development</option>
                                    <option value="FullStackDev">Full Stack Development</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex gap-2 mt-1">
                            <div className='input-container'>
                                <label htmlFor="range">Budget Range(USD)*</label> <br />
                                <select name="range" id="range" defaultValue="Select" className='input-field select'>
                                    <option disabled value="Select">Select</option>
                                    <option value="100-500">$100-$500</option>
                                    <option value="500-1000">$500-$1000</option>
                                    <option value="1000+">$1000+</option>
                                </select>
                            </div>

                            <div className='input-container'>
                                <label htmlFor="country">Country*</label> <br />
                                <select name="country" id="country" defaultValue="Select" className='input-field select'>
                                    <option disabled value="Select">Select</option>
                                    <option value="India">India</option>
                                    <option value="Canada">Canada</option>
                                    <option value="UK">UK</option>
                                </select>
                            </div>
                        </div>

                        <div className='mt-1'>
                            <label htmlFor="message">Your Message*</label><br/>
                            <textarea name="message" id="message" placeholder='Enter here...' required className='input-field' rows={9}></textarea>
                        </div>

                        <div className='mt-1'>
                            <a href="#" className='btn'>Send Message</a>
                        </div>
                    </form>

                    <div className='info'>
                        <div className='detail gap-4'>
                            <div>
                                <h6>Address</h6>
                                <p>
                                    Near Netaji Sporting Club, <br /> Khudiram Pally, Kolkata - 700049
                                </p>
                            </div>
                            <div>
                                <h6>Contact</h6>
                                <p>
                                    Phone: 6290005151 <br /> Email: debnath.pradeep619@gmail.com
                                </p>
                            </div>
                            <div>
                                <h6>Time</h6>
                                <p>
                                    Mon-Sat: 19:00 - 00:00 <br /> Sun: 9:00 - 00:00
                                </p>
                            </div>
                        </div>

                        <div className='bg-header rounded-b'>
                            <h5>Stay Connected</h5>

                            <Socials marginTop="mt-2" colorInverseClass="black-inverse"/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default ContactMe