import React from 'react';
import { FaPhoneAlt, FaEnvelope } from 'react-icons/fa';
import BusinessStats from '../components/BusinessStats';

const teamMembers = [
    {
        name: 'Emily Rees',
        title: 'Customer Advisor',
        phone: '(123) 345-6789',
        email: 'emily@vehica.com',
        image: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
    {
        name: 'George Brown',
        title: 'Customer Advisor',
        phone: '(123) 345-6789',
        email: 'george@vehica.com',
        image: 'https://randomuser.me/api/portraits/men/45.jpg',
    },
    {
        name: 'Isabella Evans',
        title: 'Customer Advisor',
        phone: '(123) 345-6789',
        email: 'isabella@vehica.com',
        image: 'https://randomuser.me/api/portraits/women/46.jpg',
    },
    {
        name: 'Jacob Austin',
        title: 'Customer Advisor',
        phone: '(123) 345-6789',
        email: 'jacob@vehica.com',
        image: 'https://randomuser.me/api/portraits/men/46.jpg',
    },
    {
        name: 'Kate Hendricks',
        title: 'Customer Advisor',
        phone: '(123) 345-6789',
        email: 'kate@vehica.com',
        image: 'https://randomuser.me/api/portraits/women/47.jpg',
    },
    {
        name: 'Ralph Davin',
        title: 'Customer Advisor',
        phone: '(123) 345-6789',
        email: 'ralph@vehica.com',
        image: 'https://randomuser.me/api/portraits/men/47.jpg',
    },
    {
        name: 'Sophia Kennith',
        title: 'Customer Advisor',
        phone: '(123) 345-6789',
        email: 'sophia@vehica.com',
        image: 'https://randomuser.me/api/portraits/women/48.jpg',
    },
];

const OurTeam = () => {
    return (
        <div className="bg-white py-16 px-6 lg:px-20">
            <h2 className="text-4xl font-bold text-center mb-12">Meet Our Team</h2>

            {/* <div className="flex w-[60%] justify-center flex-col md:flex-row gap-8 items-start bg-white p-6 rounded-xl shadow-md">

                <div className="relative w-full md:w-1/3 rounded-xl overflow-hidden">
                    <img
                        src="https://randomuser.me/api/portraits/men/32.jpg"
                        alt="Jacob Austin"
                        className="w-full h-[350px] object-cover rounded-xl"
                    />
  
                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-4">
                        <button className="bg-white w-10 h-10 flex items-center justify-center rounded-full shadow hover:bg-gray-100">
                            F
                        </button>
                        <button className="bg-white w-10 h-10 flex items-center justify-center rounded-full shadow hover:bg-gray-100">
                            X
                        </button>
                        <button className="bg-white w-10 h-10 flex items-center justify-center rounded-full shadow hover:bg-gray-100">
                            IG
                        </button>
                        <button className="bg-white w-10 h-10 flex items-center justify-center rounded-full shadow hover:bg-gray-100">
                            YT
                        </button>
                    </div>
                </div>

              
                <div className="flex-1">
                    <h2 className="text-2xl font-bold text-gray-800">Jacob Austin</h2>
                    <p className="text-gray-500 font-medium mb-4">Founder & CEO - Listivo</p>
                    <p className="text-gray-600 leading-relaxed mb-6">
                        At Wayne_Auto_Sales, we remain committed to building trust, delivering quality,
                        and creating value for both our clients and our team. To our valued clients,
                        thank you for choosing us as your trusted partner in finding the right vehicle.
                        Your confidence inspires us to continually raise our standards of service.
                        To our dedicated staff, your hard work, integrity, and innovation are the
                        driving force behind our growth and success. Together, we will continue to
                        shape Wayne_Auto_Sales into a brand defined by excellence, reliability, and
                        community trust.
                    </p>

                   
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 border rounded-lg px-4 py-3 shadow-sm">
                            <span className="text-gray-600">📞</span>
                            <span className="font-semibold text-gray-800">(123) 345-6789</span>
                        </div>
                        <div className="flex items-center gap-3 border rounded-lg px-4 py-3 shadow-sm">
                            <span className="text-gray-600">✉️</span>
                            <span className="font-semibold text-gray-800">jacob@tangibledesign.net</span>
                        </div>
                    </div>
                </div>
            </div> */}

            <div className="flex flex-col gap-8 mb-12 w-full md:w-[50%] lg:w-[90%] mx-auto">
                <div className="max-w-4xl mx-auto text-center text-gray-700 flex flex-col items-center justify-center">
                    <h3 className="text-xl font-semibold mb-4">
                        8 Years of Driving Dreams with Wayne_Auto_Sales
                    </h3>
                    <p className="max-w-3xl">
                        We’ve spent nearly a decade connecting drivers with the perfect ride.
                        Whether you're buying your first car or upgrading to your dream vehicle, our expert team is here to guide you every mile of the way.
                        Trusted, transparent, and tailored to your budget — that’s the Wayne_Auto_Sales promise.
                    </p>
                </div>

                <div className="w-full grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-6">
                    {teamMembers.map((member, index) => (
                        <div key={index} className="text-center bg-slate-100 pb-5 rounded-lg relative z-0">
                            <div className="relative">
                                <img src={member.image} alt={member.name} className="h-72 w-full object-cover rounded-t-lg" />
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
                                <h4 className="mt-4 text-lg font-semibold">{member.name}</h4>
                                <p className="text-sm text-red-600">{member.title}</p>
                                <hr className="my-2" />
                                <div className="mt-1 text-sm text-gray-600">
                                    <p className="flex items-center justify-center gap-1">
                                        <FaPhoneAlt className="text-red-600" /> {member.phone}
                                    </p>
                                    <p className="flex items-center justify-center gap-1">
                                        <FaEnvelope className="text-red-600" /> {member.email}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div className='py-4 bg-slate-50'>
                    <BusinessStats />
                </div>
            </div>
        </div>
    );
};

export default OurTeam;
