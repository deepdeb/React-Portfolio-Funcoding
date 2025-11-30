import Slider from 'react-slick'
import { FaStar } from 'react-icons/fa'
import Profile1 from '../../Assets/Images/testimonial images/profile1.jpg'
import Profile2 from '../../Assets/Images/testimonial images/profile2.jpg'
import Profile3 from '../../Assets/Images/testimonial images/profile3.jpg'
import Profile4 from '../../Assets/Images/testimonial images/profile4.jpg'
import Profile5 from '../../Assets/Images/testimonial images/profile5.jpg'
import "slick-carousel/slick/slick.css"
import "slick-carousel/slick/slick-theme.css"
import './Testimonial.css'

const Testimonial = () => {

    const renderTestimonialData = testimonialsData.map(review => {
        return (
            <div className="card testimonial-card" key={review.id}>
                <div className='flex gap-2'>
                    <div className='profile'>
                        <img src={review.image} />
                    </div>
                    <div>
                        <h4>{review.name}</h4>
                        <p>{review.title}</p>
                        <span>{Array.from({length: review.rating}, (_, i) => (
                            <FaStar key={i} className='rating-star'/>
                        ))}</span>
                    </div>
                </div>
                <div>
                    <p className='para'>{review.text}</p>
                </div>
            </div>
        )
    })

    return (
        <section>
            <div className="wrapper p-block-9 border-btm">
                <div className='text-center'>
                    <span className="sub-text overlay-text middle" datatype='Client Testimonials'> client testimonials</span>
                    <h2>Testimonials that<br /> <span className="yellow-text"> Speak</span></h2>
                </div>

                <Slider {...settings} className='mt-5'>
                    {renderTestimonialData}
                </Slider>
            </div>
        </section>
    )
}

export default Testimonial


const testimonialsData = [
    {
        id: 1,
        name: "Leslie Anderson",
        title: "CEO, SAP Labs",
        image: Profile1,
        rating: 4,
        text: "Punctual and responsible. Working with him has been a blessing."
    },
    {
        id: 2,
        name: "Michael Roberts",
        title: "CTO, Tech Innovations",
        image: Profile2,
        rating: 5,
        text: "A fantastic collaborator with an incredible attention to detail. Highly recommend working with him!"
    },
    {
        id: 3,
        name: "Sarah Johnson",
        title: "Project Manager, GreenTech",
        image: Profile3,
        rating: 4,
        text: "Always delivers results on time, and his communication skills are second to none."
    },
    {
        id: 4,
        name: "Emily Davis",
        title: "Lead Developer, CodeX Solutions",
        image: Profile4,
        rating: 5,
        text: "One of the best professionals I've worked with. His technical expertise is outstanding!"
    },
    {
        id: 5,
        name: "James Parker",
        title: "Marketing Director, Bright Media",
        image: Profile5,
        rating: 4,
        text: "Creative, efficient, and a true team player. It was a pleasure to work alongside him."
    }
];


var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 2,
    slidesToScroll: 1,
    responsive: [
        {
            breakpoint: 790,
            settings: {
                slidesToShow: 1
            }
        }
    ]
}
