import { FaPenRuler } from 'react-icons/fa6'
import './Services.css'
import { FaArrowRight, FaLaptopCode, FaPenNib } from 'react-icons/fa'

const Services = () => {

    const renderServicesData = servicesData.map(service => {
        return (
            <div className='card design' key={service.id}>
                <span className='service-icon'>{service.icon}</span>
                <h4 className='m-block-1'>{service.title}</h4>
                <p className='m-block-1 hide-text'>{service.description}</p>
                <a href="#" className='link'>
                    Learn more
                    &nbsp;
                    <FaArrowRight className='arrow yellow-text' />
                </a>
            </div>
        )
    })

    return (
        <section>
            <div className="wrapper p-block-9 border-btm">
                <div className="flex between gap-4">
                    <div>
                        <span className="sub-text overlay-text" datatype='Services'>My Specialization</span>
                        <h2>
                            <span className='yellow-text'>Services</span> I Provide
                        </h2>
                    </div>

                    <a href="#" className='btn self-end'>View All Services</a>
                </div>

                <div className='flex gap-2 stretch mt-5'>
                    {renderServicesData}
                </div>
            </div>
        </section>
    )
}

export default Services


const servicesData = [
    {
        id: 1,
        title: 'UI/UX Design',
        description: 'I offer professional UI/UX design services that blend aesthetics with functionality, creating intuitive, user-friendly interfaces.',
        icon: <FaPenRuler />,
    },
    {
        id: 2,
        title: 'Application Design',
        description: 'I provide professional app design services, creating user-friendly and visually engaging interfaces tailored to your brand.',
        icon: <FaPenNib />,
    },
    {
        id: 3,
        title: 'Website Design',
        description: 'I offer professional website design services that blend aesthetics with functionality, creating intuitive, user-friendly interfaces. I offer professional website design services that blend aesthetics with functionality, creating intuitive, user-friendly interfaces',
        icon: <FaLaptopCode />,
    }
]