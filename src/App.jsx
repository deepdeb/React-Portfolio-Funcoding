import AboutMe from "./Components/AboutMe/AboutMe"
import ContactMe from "./Components/ContactMe/ContactMe"
import Education from "./Components/Education/Education"
import Footer from "./Components/Footer/Footer"
import Headline from "./Components/Headline/Headline"
import Hero from "./Components/Hero/Hero"
import Navbar from "./Components/Navbar/Navbar"
import Plans from "./Components/Plans/Plans"
import Projects from "./Components/Projects/Projects"
import Services from "./Components/Services/Services"
import Testimonial from "./Components/Testimonial/Testimonial"

const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Headline />
      <Services />
      <AboutMe />
      <Projects />
      <Headline />
      <Education />
      <Plans />
      <Headline />
      <Testimonial />
      <ContactMe />
      <Headline/>
      <Footer />
    </div>
  )
}

export default App