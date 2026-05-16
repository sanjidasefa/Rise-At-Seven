import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode, Scrollbar } from 'swiper/modules'; // Scrollbar মডিউল ইমপোর্ট করুন

// Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/autoplay';
import 'swiper/css/scrollbar'; 

import Counter from "./Counter";

const stats = [
  { id: 1, num: 4496, suffix: "%+", label: "Increase in search demand for brand + product" },
  { id: 2, num: 36.9, suffix: "K", label: "Category clicks in 4 weeks" },
  { id: 3, num: 29, suffix: "%", label: "Increase in revenue YoY" },
  { id: 4, num: 1, prefix: "#", label: "On Google (above Amazon)" },
];

export default function StatsCarousel() {
  return (
    <section className="pt-15 mb-5 md:px-7">
      <div className="">
        <Swiper
          modules={[Autoplay, FreeMode, Scrollbar]} // এখানে Scrollbar যোগ করুন
          spaceBetween={15}
          slidesPerView={1}
          freeMode={true}
          loop={false}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          scrollbar={{
            draggable: true,
            hide: false, 
            el: '.custom-scrollbar', 
          }}
          className="pb-16"
        >
          {stats.map((item) => (
            <SwiperSlide key={item.id}>
              <div className="w-full bg-white rounded-2xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4  p-6 lg:p-10 h-[150px]">
                <h2 className="text-6xl font-bold tracking-tighter text-black">
                  {item.prefix && <span>{item.prefix}</span>}
                  <Counter value={item.num} />
                  {item.suffix && <span>{item.suffix}</span>}
                </h2>
                <div className="mt-4 text-left text-black font-sans text-base lg:text-lg font-medium leading-tight">
                  {item.label}
                </div>
              </div>
            </SwiperSlide>
          ))}
          <div className="custom-scrollbar mt-10 !h-[4px] bg-white !relative rounded-full overflow-hidden"></div>
        </Swiper>
      </div>
    </section>
  );
}