import { FaArrowRight, FaCheck } from 'react-icons/fa'
import './Plans.css'

const Plans = () => {
    const renderPlanData = pricingData.map(plan => {
        return (
            <div key={plan.id} className="card">
                <div className="bg-header flex between">
                    <div>
                        <strong>{plan.title}</strong>
                        <h5 className='mt-1'>
                            {plan.price}
                            <small>/{plan.unit}</small>
                        </h5>
                    </div>

                    <a href="#" className='icon-container black-inverse rotate self-start'>
                        <FaArrowRight />
                    </a>
                </div>

                <ul>
                    {plan.features.map(feature => {
                        return (
                            <li
                                className='feature flex gap-1 mt-1'
                                key={feature.id}
                                style={{ opacity: feature.included ? 1 : 0.15 }}
                            >
                                <span className='check'><FaCheck /></span>
                                <p>{feature.label}</p>
                            </li>
                        )
                    })}
                </ul>
            </div>
        )
    })
    return (
        <section>
            <div className="wrapper p-block-9">
                <div className="flex between gap-4">
                    <div>
                        <span className="sub-text overlay-text" datatype='Pricing Table'>Pricing Table</span>
                        <h2>
                            My<span className='yellow-text'> Pricing Models</span>
                        </h2>
                    </div>

                    <a href="#" className='btn self-end'>Get Started</a>
                </div>

                <div className="flex mt-5 gap-5">
                    {renderPlanData}
                </div>
            </div>
        </section>
    )
}

export default Plans


const pricingData = [
    {
        id: 1,
        title: 'Hourly',
        price: '$80',
        unit: 'Hour',
        features: [
            {
                id: 1,
                label: 'Landing Page',
                included: true
            },
            {
                id: 2,
                label: 'Responsive UI Development',
                included: true
            },
            {
                id: 3,
                label: 'REST API Development',
                included: true
            },
            {
                id: 4,
                label: 'Database Design & Integration',
                included: false
            },
            {
                id: 5,
                label: 'Authentication & Authorization',
                included: false
            },
            {
                id: 6,
                label: 'Performance Optimization',
                included: false
            },
            {
                id: 7,
                label: 'Cloud Deployment (AWS / Azure / GCP)',
                included: false
            },
            {
                id: 8,
                label: 'Unit & Integration Testing',
                included: false
            },
            {
                id: 9,
                label: 'CI/CD Pipeline Setup',
                included: false
            }
        ]
    },
    {
        id: 2,
        title: 'Monthly',
        price: '$9600',
        unit: 'Month',
        features: [
            {
                id: 1,
                label: 'Landing Page',
                included: true
            },
            {
                id: 2,
                label: 'Responsive UI Development',
                included: true
            },
            {
                id: 3,
                label: 'REST API Development',
                included: true
            },
            {
                id: 4,
                label: 'Database Design & Integration',
                included: true
            },
            {
                id: 5,
                label: 'Authentication & Authorization',
                included: true
            },
            {
                id: 6,
                label: 'Performance Optimization',
                included: true
            },
            {
                id: 7,
                label: 'Cloud Deployment (AWS / Azure / GCP)',
                included: false
            },
            {
                id: 8,
                label: 'Unit & Integration Testing',
                included: false
            },
            {
                id: 9,
                label: 'CI/CD Pipeline Setup',
                included: false
            }
        ]
    },
    {
        id: 3,
        title: 'Quarterly',
        price: '$28000',
        unit: 'Qtr',
        features: [
            {
                id: 1,
                label: 'Landing Page',
                included: true
            },
            {
                id: 2,
                label: 'Responsive UI Development',
                included: true
            },
            {
                id: 3,
                label: 'REST API Development',
                included: true
            },
            {
                id: 4,
                label: 'Database Design & Integration',
                included: true
            },
            {
                id: 5,
                label: 'Authentication & Authorization',
                included: true
            },
            {
                id: 6,
                label: 'Performance Optimization',
                included: true
            },
            {
                id: 7,
                label: 'Cloud Deployment (AWS / Azure / GCP)',
                included: true
            },
            {
                id: 8,
                label: 'Unit & Integration Testing',
                included: true
            },
            {
                id: 9,
                label: 'CI/CD Pipeline Setup',
                included: true
            }
        ]
    },
];