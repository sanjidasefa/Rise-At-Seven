import React from "react";
import { ArrowUpRight, X, Link as LinkIcon } from "lucide-react";
import social from '../../assets/social.webp'
const SocialCampaing = () => {
  return (
    <section className="font-sans">
      <div className="px-4  mx-auto">
  {/* Image Section */}
<div className="relative flex items-center justify-center w-full overflow-hidden rounded-2xl bg-black/50 p-5 md:p-10 lg:p-20">
  <div className="absolute top-0 left-0 w-full h-full blur-xl scale-125 opacity-90 z-0 overflow-hidden">
    <img
      src={social}
      className="w-full h-full object-cover"
      alt=""
    />
  </div>
  <div className="relative z-10 w-full rounded-xl lg:rounded-2xl overflow-hidden">
    <div className="relative w-full overflow-hidden" style={{ paddingTop: "75%" }}>
      <img
        src={social}
        className="absolute top-0 left-0 w-full h-full object-cover"
        alt=""
      />
    </div>
  </div>
</div>
        {/* Content Section */}
        <div className="max-w-7xl mx-auto lg:px-20"> 
          <div className="mx-auto">
            <div className="w-2/3 md:w-full md:mb-16 mt-15 md:mt-20">
              <h1 className="text-3xl lg:text-6xl leading-[1.1] font-semibold">
                How a small lighting retailer outranked Amazon to pos. #1 with a search-first social campaign
              </h1>
            </div>
            <div className="mt-5 md:mt-10 flex flex-col md:flex-row gap-4 md:gap-24">
              <div className="md:w-1/4">
                <h2 className="text-black font-bold text-xl lg:text-2xl tracking-tight">
                  What we did
                </h2>
              </div>
              <div className="md:w-3/4 space-y-5">
                <p className="text-base lg:text-lg text-gray-900 leading-relaxed">
                  To launch and scale demand for <span className="italic">Pooky's rechargeable lights</span>, we executed a <strong>Rise Everywhere</strong> campaign, our proprietary process that fuses social-first content and digital PR to influence both <span className="italic">brand</span> and <span className="italic">category-level</span> search demand. And we did it on a tight budget!
                </p>

                <p className="text-base lg:text-lg text-gray-900 leading-relaxed">
                  We started with a pain-point-first strategy: tackling a real issue millions face, renters who can't drill holes into walls. It was the perfect setup for introducing rechargeable lighting as the solution.
                </p>

                <p className="text-base lg:text-lg text-gray-900 leading-relaxed">
                  Using just 13 creators from <strong>The Rise Network</strong>, and two of our very own creators, we handpicked high-performing talent with strong niche engagement to create short-form content across TikTok and Instagram Reels. The content was built for virality-leading with the "one rule in my house", we never ever ever use the "big light" trend. We optimised not just for reach and views, but discoverability across search surfaces within social platforms to appear for lighting searches, rechargeable lights and more on social search.
                </p>

                <p className="text-base lg:text-lg text-gray-900 leading-relaxed">
                  We amplified impact using Spark Ads to boost performance and drive direct conversions.
                </p>
                
                <p className="text-base lg:text-lg text-gray-900 leading-relaxed">
                  But it didn't stop there. We layered in PR, securing coverage that added trust, credibility, and cultural relevance. Think style-led features, trend pieces, and "get the look" stories that made rechargeable lighting aspirational.
                </p>

                <p className="text-base lg:text-lg text-gray-900 leading-relaxed">
                  We had created a full-funnel campaign in just 4 weeks that didn't just raise awareness, it actively shaped search behaviour, reduced acquisition costs, and helped Pooky own a new product category.
                </p>

                {/* Button Section */}
                <div className="pt-6 mb-2">
                  <button className="w-full md:w-fit  flex items-center justify-center gap-2 px-6 py-2 bg-white rounded-full font-bold">
                    See It Live <ArrowUpRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialCampaing;