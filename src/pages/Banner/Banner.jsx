import React from 'react';
import { FaGooglePlay } from "react-icons/fa";
import { FaAppStoreIos } from "react-icons/fa";
import banimg from "../../../public/hero.png";
import States from '../States/States';

const Banner = () => {
  return (
    <section className="text-center py-16 bg-[#F9FAFB]">
    <h1 className="font-extrabold text-4xl md:text-5xl text-gray-900">
        We Build
      </h1>
      <h1 className="text-4xl md:text-5xl font-extrabold mt-2">
        <span className="text-[#8B5CF6]">Productive</span>
        <span className="text-gray-900">Apps</span>
      </h1>

   <p className='text-gray-400 mt-3'>At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.<br/>Our goal is to turn your ideas into digital experiences that truly make an impact.</p>

 <div className="flex justify-center gap-4 mt-6">
        <a
          href="https://play.google.com/"
          target="_blank"
          rel=""
          className="flex items-center gap-2 px-5 py-3 bg-white text-gray-800  rounded-xl shadow-sm hover:shadow-md transition"
        >
          <FaGooglePlay className="text-black text-xl" />
          Google Play
        </a>
        <a
          href="https://www.apple.com/app-store/"
          target="_blank"
          rel=""
          className="flex items-center gap-2 px-5 py-3 bg-white text-gray-800 rounded-xl shadow-sm hover:shadow-md transition"
        >
          <FaAppStoreIos className="text-black text-xl" />
          App Store
        </a>
      </div>
      <div className="flex justify-center mt-10">
        <img
          src={banimg}
          alt=""
          className="w-[320px] md:w-[400px] lg:w-[450px] "
        />
      </div>
      <States></States>
    </section>
  );
};

export default Banner;
