import React from "react";
import heroCard1 from "../../assets/heroCard1.webp";
import heroCard2 from "../../assets/heroCard2.webp";
import { ArrowUpRight } from "lucide-react";

const Result = () => {
  return (
    <div className="px-4  mx-auto">
      <div className="flex flex-col md:flex-row gap-3 mt-15 ">
        {/* Card 1 */}
        <div className="relative flex items-center justify-center w-full overflow-hidden rounded-3xl bg-black/50 group p-3 md:p-10 lg:p-15">
          {/* Background Blurred Image */}
          <div className="absolute top-0 left-0 w-full h-full blur-xl scale-125 opacity-90 z-0 overflow-hidden">
            <img
              src={heroCard1}
              className="w-full h-full object-cover"
              alt=""
            />
          </div>
          <div className="relative z-10 w-full p-2 md:p-4">
            <div className="relative w-full overflow-hidden rounded-2xl shadow-2xl">
              <img
                src={heroCard1}
                className="w-full h-auto object-contain display-block"
                alt="Result 1"
              />
            </div>
          </div>
        </div>
        <div className="relative flex items-center justify-center w-full overflow-hidden rounded-3xl bg-black/50 group p-3 md:p-10 lg:p-15">
          {/* Background Blurred Image */}
          <div className="absolute top-0 left-0 w-full h-full blur-xl scale-125 opacity-90 z-0 overflow-hidden">
            <img
              src={heroCard2}
              className="w-full h-full object-cover"
              alt=""
            />
          </div>
          <div className="relative z-10 w-full p-2 md:p-4">
            <div className="relative w-full overflow-hidden rounded-2xl shadow-2xl">
              <img
                src={heroCard2}
                className="w-full h-auto object-contain display-block"
                alt="Result 2"
              />
            </div>
          </div>
        </div>
      </div>
      <div className='lg:px-80'>
          {/* Content Section */}
      <div className="md:m-10 w-2/3 md:w-full mt-15 md:mt-25">
      <h1 className="text-3xl lg:text-6xl font-semibold leading-[0.9] tracking-tighter">
       Driving 29% in YoY revenue from a 4-week campaign
      </h1>
    </div>
    <div className=" flex flex-col md:flex-row gap-2 md:gap-50 ">
         <div className="mt-5 flex flex-col md:flex-row gap-2 md:gap-50 ">
      <div className=''>
        <h2 className="text-grey-900 font-semibold text-lg/tight  lg:text-lg/tight | xl:text-2xl/none | 4xl:text-3xl/none font-sans-primary font-medium tracking-tight js-heading">
         The results
        </h2>
      </div>
      <div className="flex-[2]">
        <p className='text-sm font-sans-primary leading-normal text-pretty mb-5 | lg:text-base text-grey-900'>
         Search demand for Pooky Rechargeable lights saw a +4496% increase, which drove non-brand rankings to position 1, outranking Amazon. In 4 weeks, the campaign generated 37K clicks to the site, 22 media placements including Daily Mail, Independent, and reached 4.3 million people. Brand impressions on Google also went up 36% YoY. Pooky still holds positon 1 rankings to date
        </p>

      <p className='mt-5 text-sm font-sans-primary leading-normal text-pretty mb-5 | lg:text-base text-grey-900'>
          Revenue increased by 23% YoY, and Pooky selected Rise at Seven as their ongoing agency for social and PR. We set out to make Pooky the category leader in rechargeable lighting. Through a smart, multi-channel strategy led by search insight and powered by content, PR and social, we didn't just meet demand. We built it from scratch.
        </p>

      <p className='mt-5 text-sm font-sans-primary leading-normal text-pretty mb-5 | lg:text-base text-grey-900'>
        Because of social SEO, the videos also ranked on social and appeared in the SERP on Google.
        </p>
      </div>
    </div>
    </div>
      </div>
    </div>
  );
};

export default Result;
