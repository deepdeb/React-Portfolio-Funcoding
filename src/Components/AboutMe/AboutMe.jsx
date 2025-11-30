import aboutMeImage from '../../Assets/Images/About Me Yellow.png'
import './AboutMe.css'
import CV from '../../Assets/Documents/Pradeep React Fullstack.pdf'

const AboutMe = () => {
  return (
    <section>
      <div className='flex gap-5 wrapper p-block-9 border-btm'>
        <div className="about-image">
          <img className='about-img' src={aboutMeImage} alt="" />
        </div>

        <div className="about-content">
          <span className='sub-text overlay-text' datatype='About Me'>About Me</span>
          <h2>Who is <span className='yellow-text'>Pradeep Debnath?</span></h2>
          <p className='para'>
            A web developer passionate about clean code, modern design, user experience, and building responsive, accessible, and high-performing digital products.
          </p>

          <div className='flex gap-2 m-block-3'>
            <div>
              <h6>09+</h6>
              <p>Projects Completed</p>
            </div>
            <div>
              <h6>04+</h6>
              <p>Industries Covered</p>
            </div>
            <div>
              <h6>2.8+</h6>
              <p>Years of Experience</p>
            </div>
          </div>

          <a href={CV} download="Pradeep CV" className='btn'>Download CV</a>

        </div>
      </div>
    </section>
  )
}

export default AboutMe