import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const responsive = {
    superLargeDesktop: { breakpoint: { max: 4000, min: 1536 }, items: 4 }, // 2xl and above
    xl: { breakpoint: { max: 1536, min: 1280 }, items: 3 }, // xl screens
    lg: { breakpoint: { max: 1280, min: 1024 }, items: 3 }, // lg screens
    md: { breakpoint: { max: 1024, min: 768 }, items: 2 }, // md screens
    sm: { breakpoint: { max: 768, min: 640 }, items: 2 }, // sm screens (small tablets)
    mobile: { breakpoint: { max: 640, min: 0 }, items: 1 }, // mobile
};

const teamMembers = [
    {
        name: "Emily Rees",
        role: "Customer Advisor",
        email: "emily@vehica.com",
        phone: "(123) 345-6789",
        image: "https://randomuser.me/api/portraits/women/44.jpg",
    },
    {
        name: "George Brown",
        role: "Customer Advisor",
        email: "george@vehica.com",
        phone: "(123) 345-6789",
        image: "https://randomuser.me/api/portraits/men/65.jpg",
    },
    {
        name: "Isabella Evans",
        role: "Customer Advisor",
        email: "isabella@vehica.com",
        phone: "(123) 345-6789",
        image: "https://randomuser.me/api/portraits/women/68.jpg",
    },
    {
        name: "Jacob Martin",
        role: "Customer Advisor",
        email: "jacob@vehica.com",
        phone: "(123) 345-6789",
        image: "https://randomuser.me/api/portraits/men/72.jpg",
    },
];

export default function TeamSection() {

    return (
        <div className='w-full flex justify-center'>
            <div className="w-full lg:w-[90%] xl:w-[85%] mx-auto px-4">
                <h2 className="text-center text-xl lg:text-2xl font-bold text-gray-900 mb-4 capitalize">meet our team</h2>
                {teamMembers.length === 0 ? (
                    <p className="text-center text-gray-500">No Members available.</p>
                ) : (
                    <Carousel
                        autoPlay
                        autoPlaySpeed={5000}
                        infinite
                        arrows
                        responsive={responsive}
                        transitionDuration={500}
                        containerClass="gap-x-4"
                        itemClass="px-3 py-4"
                    >
                        {teamMembers.map((member, idx) => (
                            <div
                                key={idx}
                                className="bg-white text-black rounded-xl min-w-[350px] max-w-[360px] shadow-md overflow-hidden relative"
                            >
                                <div className="relative">
                                    <img src={member.image} alt={member.name} className="h-72 w-full object-cover" />
                                    <div className="absolute bottom-[-20px] left-3 flex gap-2 z-10">
                                        <button className="bg-red-500 p-2 rounded text-white hover:bg-red-600 shadow">
                                            <FaPhoneAlt />
                                        </button>
                                        <button className="bg-red-500 p-2 rounded text-white hover:bg-red-600 shadow">
                                            <FaEnvelope />
                                        </button>
                                    </div>
                                </div>
                                <div className="pt-6 pb-4 px-4">
                                    <h3 className="font-semibold text-lg">{member.name}</h3>
                                    <p className="text-sm text-gray-500 mb-2">{member.role}</p>
                                    <hr className="my-2" />
                                    <p className="text-sm text-red-500">{member.email}</p>
                                    <p className="text-sm text-gray-600">{member.phone}</p>
                                </div>
                            </div>
                        ))}
                    </Carousel>
                )}
            </div>
        </div>
    );
}
