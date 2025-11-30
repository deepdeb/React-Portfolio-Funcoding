import { RiBuilding2Fill, RiGraduationCapFill } from 'react-icons/ri'
import './Education.css'

const Education = () => {

    const Card = ({ items, title, icon, marginTop }) => {
        return (
            <div className='card design'>
                <div className='flex gap-1 border-btm p-bottom-1'>
                    <div className="icon-container yellow-inverse">
                        {icon}
                    </div>
                    <h3>{title}</h3>
                </div>

                <div className='mt-2'>
                    {items.map(education => {
                        return (
                            <div key={education.id} className={`flex between ${marginTop} gap-1`}>
                                <div className='institute-group'>
                                    <span className="sub-text">{education.institute}</span>
                                    <p>{education.field}</p>
                                </div>
                                <div className='list'>{education.percentage}</div>
                            </div>
                        )
                    })}
                </div>
            </div>
        )
    }

    return (
        <section>
            <div className="wrapper p-block-9 border-btm">

                <div className='text-center'>
                    <span className="sub-text overlay-text middle" datatype='Education & Work'> education & work</span>
                    <h2>My<span className="yellow-text"> Academic & <br /> Professional</span> Journey</h2>
                </div>

                <div className='mt-5 flex gap-5' style={{ alignItems: 'flex-start'}}>
                    <Card items={education} title="Education" icon={<RiGraduationCapFill />} marginTop="mt-2" />
                    <Card items={workExperience} title="Work Experience" icon={<RiBuilding2Fill />} marginTop="mt-2" />
                </div>
            </div>
        </section>
    )
}

export default Education


const education = [
    {
        id: 1,
        institute: "Gurunanak Institute of Technology",
        field: "Bachelors of Technology",
        percentage: "7.06 CGPA"
    },
    {
        id: 2,
        institute: "St. Joseph's Higher Secondary School",
        field: "Higher Secondary",
        percentage: "51.2 %"
    },
    {
        id: 3,
        institute: "De Paul School",
        field: "Secondary",
        percentage: "56.2 %"
    },

]


const workExperience = [
    {
        id: 1,
        institute: "Onebill Software Pvt Ltd",
        field: "Software Engineer",
        percentage: "Feb 2017 - Jun 2017"
    },
    {
        id: 2,
        institute: "SAP Labs India Pvt Ltd",
        field: "Software Engineer",
        percentage: "Jul 2017 - Dec 2017"
    },
    {
        id: 3,
        institute: "Microbase Infotech Pvt Ltd",
        field: "Full Stack Developer",
        percentage: "Apr 2024 - Sept 2025"
    },
    {
        id: 4,
        institute: "Tech India (SPPL)",
        field: "Full Stack Developer",
        percentage: "Oct 2025 - Present"
    },
]