import { FaBarsStaggered, FaXmark } from "react-icons/fa6"
import { FiMoon, FiSun } from "react-icons/fi"
import './Navbar.css'
import { useEffect, useState } from "react"
import Links from "../../Reusables/Links"
import { navbarLinks } from "../../Utils/Constants.js"



const Navbar = () => {

    const [isMenuActive, setIsMenuActive] = useState(false)
    const [theme, setTheme] = useState('dark');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
    }, [theme])

    const toggleTheme = () => {
        setTheme(prev => (prev === 'dark' ? 'light' : 'dark'))
    }

    const toggleMenu = () => {
        setIsMenuActive((prev) => !prev)
    }

    return (
        <header>
            <nav className="flex between wrapper navbar">
                <a href="#" className="logo">
                    <span>P</span> Debnath.
                </a>

                {/* desktop menu  */}
                <ul className="flex gap-2 desktop-menu">
                    <Links linkArray={ navbarLinks } />
                </ul>

                <div className="flex gap-2 nav-action">
                    <a href="#" className="icon-container border-inverse" onClick={toggleTheme}>
                        {/* <FiSun /> */}
                        {theme === "dark" ? <FiSun/> : <FiMoon/> }
                    </a>

                    <a href="#" className="btn lets-talk-btn">Let's Talk</a>

                    <a href="#" className="hamburger" onClick={toggleMenu}>
                        {isMenuActive ? <FaXmark /> : <FaBarsStaggered />}
                    </a>
                </div>

                {/* mobile menu  */}
                <ul className={`mobile-menu ${isMenuActive ? 'mobile-menu-active' : ''}`}>

                    <Links linkArray={navbarLinks} />

                    <li>
                        <a href="#" className="btn">Let's Talk</a>
                    </li>
                </ul>
            </nav>
        </header>
    )
}

export default Navbar