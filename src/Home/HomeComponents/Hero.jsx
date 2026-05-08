import React from 'react';
import hero from '../../assets/hero.jpg';
import { GoArrowUpLeft } from "react-icons/go";
import { Search, ChartLine } from 'lucide-react';

const Hero = () => {
  return (
    <main className="px-4 pt-2 pb-6 font-sans">
      <div className="relative h-[85vh] w-full rounded-[30px] overflow-hidden group shadow-sm">
        {/* Main Background Image */}
        <img 
          src={hero}
          className="absolute inset-0 h-full w-full object-cover" 
          alt="Pooky Project"
        />
        
        {/* Subtle Overlay */}
        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-700"></div>
        
        <div className="absolute inset-0 flex flex-col justify-between p-8 md:p-12 text-white">
          
          {/* Top Section: Back Button */}
          <div className="flex items-center gap-1 text-[13px] font-semibold cursor-pointer tracking-tight hover:opacity-80 transition-opacity">
            <GoArrowUpLeft className="text-lg" /> 
            <span>Back To Case Studies</span>
          </div>
          
          {/* Bottom Section: Branding & Title */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">      
            {/* Left Side: Badge and Logo */}
            <div className="flex flex-col gap-4">
              {/* Refined Badge */}
              <div className="flex items-center gap-2 py-1.5 px-3 bg-white/10 backdrop-blur-sm text-white w-fit rounded-full text-[13px] font-bold shadow-sm">
                <Search size={14} strokeWidth={3} className="text-white"/>
                <span>Rechargeable Lights</span>
                <ChartLine size={14} strokeWidth={3} className="text-white"/>
              </div>
              
              {/* Exact Pooky Heading */}
              <h1 className="text-6xl font-bold ">
                Pooky
              </h1>
            </div>        
            {/* Right Side: Description */}
            <div className="">
                            <p className="w-2/3 text-2xl font-semibold">
                Driving demand for Pooky Rechargeable Lights
              </p>
            </div>

          </div>
        </div>
      </div>
    </main>
  );
};

export default Hero;