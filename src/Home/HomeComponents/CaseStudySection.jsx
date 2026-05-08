import React from "react";
import { ArrowUpRight, X, Link as LinkIcon } from "lucide-react";

const CaseStudySection = () => {
  return (
    <section className="font-sans">
      <div className="px-4">
        {/* Header Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-3 md:gap-10 mb-15 text-sm">
          {/* Year */}
          <div>
            <p className="text-gray-500 font-semibold">Year</p>
            <p className="text-lg">2025</p>
          </div>

          {/* Services */}
          <div>
            <p className="text-gray-500 font-semibold">Services</p>
            <p className="text-lg font-medium leading-snug mt-1">
              Paid Social, Creator/Influencer marketing
            </p>
          </div>

          {/* Industry */}
          <div>
            <p className="text-gray-500 font-semibold">Industry</p>
            <p className="text-lg font-medium leading-snug mt-1">
              Home/Interior, Ecomm/Retail
            </p>
          </div>

          {/* Share */}
          <div className="md:text-right">
            <p className="text-gray-500 font-semibold">Share</p>
            <div className="flex md:justify-end gap-3">            
              {/* LinkedIn */}
              <a className="flex items-center gap-1 rounded-full px-3 bg-white hover:bg-black hover:text-white transition">
                <span className="font-semibold">in</span>
                <ArrowUpRight size={14} />
              </a>
              {/* X */}
              <a className="flex items-center gap-1 rounded-full px-3 bg-white hover:bg-black hover:text-white transition">
                <X size={14} />
                <ArrowUpRight size={14} />
              </a>
              {/* Link */}
              <a className="flex items-center gap-1 rounded-full px-3 bg-white hover:bg-black hover:text-white transition">
                <LinkIcon size={14} />
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Title */}
       <section className=" lg:px-80">
  <div className="mx-auto">
    {/* Main Title Section */}
    <div className="md:mb-10">
      <h1 className=" text-3xl lg:text-6xl font-heading leading-[0.9] tracking-tighter">
        Driving brand demand to 22K searches a month for a Pooky rechargeable light
      </h1>
    </div>
    <div className="mt-5 flex flex-col md:flex-row gap-2 md:gap-50 ">
      <div className=''>
        <h2 className="text-grey-900 font-semibold text-lg/tight  lg:text-lg/tight | xl:text-2xl/none | 4xl:text-3xl/none font-sans-primary font-medium tracking-tight js-heading">
          The challenge
        </h2>
      </div>
      <div className="flex-[2]">
        <p className='text-sm font-sans-primary leading-normal text-pretty mb-5 | lg:text-base text-grey-900'>
          Pooky wanted more than awareness, they wanted to drive demand and discovery in tandem, in a crowded lighting market. But with Amazon dominating the clicks, we needed to outsmart, not outspend. Our mission? Find a gap the big players weren't paying attention to — and own it.
        </p>

        <p>
          <span className="text-md font-semibold">
            The search first Insight
          </span>
          {" "}— We uncovered a real, widespread problem: millions of UK renters couldn't drill holes in their walls, leaving them in the dark, literally. They needed lighting solutions that didn't require installation.
        <p>
          Pooky already had the perfect product: rechargeable lights. The problem? No one was searching for them. Demand hadn't been created yet.
        </p>
        </p>
      <p className='mt-5 text-sm font-sans-primary leading-normal text-pretty mb-5 | lg:text-base text-grey-900'>
          We set out to make Pooky the category leader in rechargeable lighting. Through a smart, multi-channel strategy led by search insight and powered by content, PR and social, we didn't just meet demand. We built it from scratch.
        </p>
      </div>
    </div>
  </div>
</section>
      </div>
    </section>
  );
};

export default CaseStudySection;