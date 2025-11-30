import { FaArrowRight } from 'react-icons/fa'
import Project1 from '../../Assets/Images/project1.jpg'
import Project2 from '../../Assets/Images/project2.jpg'
import Project3 from '../../Assets/Images/project3.jpg'
import './Projects.css'

const Projects = () => {

    const renderProjectsData = projectsData.map(project => {
        return (
            <div className="card flex gap-5 project" key={project.id}>
                <div className="project-image">
                    <img src={project.image} alt="" />
                </div>

                <div className="project-content">
                    <ul className='flex gap-1'>
                        {project.tech.map(technology => {
                            return(
                                <li key={technology.id} className='list'>{technology.list}</li>
                            )
                        })}
                    </ul>
                    <h3 className='mt-2'>{project.title}</h3>
                    <p className='para'>{project.description}</p>
                    <a href="#" className='icon-container border-inverse rotate'>
                        <FaArrowRight />
                    </a>
                </div>
            </div>
        )
    })

    return (
        <section>
            <div className="wrapper p-block-9">
                <div className="flex between gap-4">
                    <div>
                        <span className="sub-text overlay-text" datatype='My Portfolio'>My Portfolio</span>
                        <h2>
                            Let's have a look <br /> at <span className='yellow-text'>My Portfolio</span>
                        </h2>
                    </div>

                    <a href="#" className='btn self-end'>View All Projects</a>
                </div>

                <div className='flex column gap-2 mt-5'>
                    {renderProjectsData}
                </div>

            </div>
        </section>
    )
}

export default Projects



const projectsData = [
    {
        id: 1,
        title: 'Smart Financial Dashboard for Digital Management',
        description: 'A modern, user-friendly dashboard for tracking income, expenses, analytics, and card details with quick transfer and activity summaries.',
        image: Project1,
        tech: [
            {
                id: 1,
                list: 'React js'
            },
            {
                id: 2,
                list: 'Node js'
            },
            {
                id: 3,
                list: 'Material UI'
            },
        ]
    },
    {
        id: 2,
        title: 'Modern VPN App Interface for Secure Connectivity',
        description: 'A modern, user-friendly dashboard for tracking income, expenses, analytics, and card details with quick transfer and activity summaries.',
        image: Project2,
        tech: [
            {
                id: 1,
                list: 'Flutter'
            },
            {
                id: 2,
                list: 'Dart'
            },
            {
                id: 3,
                list: 'Figma'
            },
        ]
    },
    {
        id: 3,
        title: 'Smart Financial Dashboard for Digital Management',
        description: 'A modern, user-friendly dashboard for tracking income, expenses, analytics, and card details with quick transfer and activity summaries.',
        image: Project3,
        tech: [
            {
                id: 1,
                list: 'React js'
            },
            {
                id: 2,
                list: 'Node js'
            },
            {
                id: 3,
                list: 'Material UI'
            },
        ]
    },
]