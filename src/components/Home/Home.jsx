import React from 'react';
import { Link } from 'react-router';
import heroImage from '../../assets/software tester-pana.svg'
import PackageInfo from '../Packages/PackageInfo';
import Footer from '../Footer/Footer';
import Header from '../Header/Header';

const steps = [

  {
    title: "Design",
    description: "We create a design to get your approval.",
    color: "bg-rose-500",
    icon: "🎨",
  },
  {
    title: "Develop",
    description: "Start Coding to Develop The Idea into Reality",
    color: "bg-yellow-400",
    icon: "👨‍💻",
  },
  {
    title: "Testing",
    description: "Testing for Compatibility and User Experience",
    color: "bg-orange-500",
    icon: "🧪",
  },
  {
    title: "Launch",
    description: "Make it Live!",
    color: "bg-blue-900",
    icon: "🚀",
  },
  {
    title: "Listen",
    description: "We gather all the requirement by listen to you carefully.",
    color: "bg-cyan-500",
    icon: "🤝",
  },
];

export default function Home() {
  return (
    <>
      <Header/>
      <div>


        <div className="min-h-screen bg-black-100 flex items-center justify-center p-6">
          <div className="max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div>

              <h1 className="text-4xl font-extrabold text-black mb-4">
                Best Web Design &<br />
                Development Packages at<br />
                Lowest Prices
              </h1>
              <p className="text-lg text-black mb-6">
                Are you looking for affordable website development packages in India?
                <br />DevScoopTech offers affordable website development packages
                for small businesses at very affordable prices.
              </p>
              <p className="text-lg text-black mb-6">
                Get A FREE Consulting now and choose from our best web development
                packages now!
              </p>
              <div className="flex gap-4">
                <button className="bg-red-600 text-white px-6 py-3 rounded-md shadow hover:bg-red-700">
                  Request Proposal
                </button>
                <button className="bg-white text-black border px-6 py-3 rounded-md hover:bg-gray-100">
                  Our Packages
                </button>
              </div>
            </div>

            {/* Right Image */}
            <div className="hidden md:block">
              <img src={heroImage} alt="Hero Illustration" className="w-full" />
            </div>
          </div>
        </div>

        <div className="text-center px-4 py-10 max-w-6xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-black mb-4">
            Save Big On Small Business Website Development Packages In India
          </h1>
          <p className="text-gray-700 mb-2">
            Give your business a kick start with developing a website. DevScoopTech offers affordable website development packages for small businesses, and provide great features to make your website unique and attractive to your industry competitors.
          </p>
          <p className="text-gray-700 mb-6">
            We understand the <span className="text-red-500">benefits of a website</span> for any business thus we offer affordable website development pricing packages to serve every single business no matter small, big or startup.
          </p>

          <div className="grid md:grid-cols-3 gap-6 justify-center items-start">
            {steps.slice(0, 3).map((step, index) => (
              <StepCard key={index} {...step} />
            ))}
          </div>

          <div className="mt-6 grid md:grid-cols-2 gap-6 justify-center items-start">
            {steps.slice(3).map((step, index) => (
              <StepCard key={index + 3} {...step} />
            ))}
          </div>

          <PackageInfo />
        </div>

        
        <Footer/>
      </div>
    </>



  );
}

function StepCard({ title, description, color, icon }) {
  return (
    <div className={`${color} text-white p-6 rounded-2xl shadow-md`}>
      <div className="text-4xl mb-3">{icon}</div>
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <p className="text-sm">{description}</p>
    </div>


  );
}
