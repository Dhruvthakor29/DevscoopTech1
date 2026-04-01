import React from 'react'   
import { Link } from 'react-router';   
import contactImage from '../../assets/feedback.svg'; 

export default function ContactUs() {
    return (
           <section className="bg-gray-100 py-16 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-10">
        
        {/* Left Image Circle */}
        <div className="relative flex-shrink-0">
          <div className="relative w-[280px] h-[280px] md:w-[350px] md:h-[350px] rounded-full overflow-hidden border-8 border-white shadow-lg">
            <img
              src={contactImage}
              alt="Contact Desk"
              className="object-cover w-full h-full"
            />
          </div>

          {/* Orange circles (decorative) */}
          <div className="absolute top-0 -left-6 w-12 h-12 border-8 border-orange-500 rounded-full"></div>
          <div className="absolute bottom-0 left-6 w-10 h-10 bg-orange-600 rounded-full"></div>
        </div>

        {/* Right Text Section */}
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-semibold mb-4">Contact Us</h2>
          <p className="text-gray-600 mb-6 max-w-md">
            We are here to meet any business need and to promote your company online!
          </p>

          <hr className="border-t-2 border-orange-400 w-24 mx-auto md:mx-0 mb-6" />

          <p className="mb-2"><span className="font-bold">Phone:</span> <a href="tel:+91 9265443098" className="text-gray-800 underline">9265443098</a></p>
          {/* <p className="mb-2"><span className="font-bold">Location:</span> 75 Street Sample, WI 63025</p> */}
          <p className="mb-4"><span className="font-bold">Mail:</span> <a href="mailto:devscoop07@gmail.com" className="text-blue-700 underline">devscoop07@gmail.com</a></p>

          
        </div>
      </div>
    </section>
    );
}

// 