import ProfileImg from '../../Assets/Images/Profile3.png'
import './Hero.css'
import CV from '../../Assets/Documents/Pradeep React Fullstack.pdf'

const Hero = () => {
  return (
    <section>
        <div className='hero-section flex wrapper gap-4 p-block-9'>
            <div className="hero-content">
              <span className='sub-text'>Hello there!</span>
              <h1>
                <span className="yellow-text">I'm Pradeep Debnath, </span>
                Full Stack Developer based in Kolkata.
              </h1>
              <p className='para'>
                I am an experienced Full Stack Developer with 3+ years of expertise in the field, working on various domains.
              </p>
              
              <div className='flex gap-2'>
                <a href="#" className='btn'>View my work</a>
                <a href={CV} download="Pradeep CV" className='btn border-btn'>Download CV</a>
              </div>
            </div>

            <div className="hero-image">
                <img src={ProfileImg}/>
            </div>
        </div>
    </section>
  )
}

export default Hero