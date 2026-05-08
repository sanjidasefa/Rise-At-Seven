import React from 'react';
<script src="https://cdn.jsdelivr.net/npm/swiper@11/swiper-element-bundle.min.js"></script>
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';

const VidioSection = () => {
  return (
    <section className="mt-10 w-full pb-12 xl:pb-24 overflow-hidden">
      <Swiper
        spaceBetween={20}
        slidesPerView={'auto'}
        loop={true}
        autoplay={{
          delay: 0,
          disableOnInteraction: false,
        }}
        speed={5000}
        modules={[Autoplay]}
        className="w-full flex "
      >
        <SwiperSlide style={{ width: '484.8px' }}>
          <video 
            src="https://servd-rise-atseven.b-cdn.net/production/videos/snaptik_7400486961338764577.mp4" 
            className="w-full h-full object-cover rounded-xl"
            autoPlay muted loop playsInline
          />
        </SwiperSlide>

        <SwiperSlide style={{ width: '484.8px' }}>
          <video 
            src="https://servd-rise-atseven.b-cdn.net/production/videos/snaptik_7493941779041946897.mp4" 
            className="w-full h-full object-cover rounded-xl"
            autoPlay muted loop playsInline
          />
        </SwiperSlide>
    

        <SwiperSlide style={{ width: '484.8px' }}>
          <video 
            src="https://servd-rise-atseven.b-cdn.net/production/videos/snaptik_7509891084370070806.mp4" 
            className="w-full h-full object-cover rounded-xl"
            autoPlay muted loop playsInline
          />
        </SwiperSlide>

        <SwiperSlide style={{ width: '484.8px' }}>
          <video 
            src="https://servd-rise-atseven.b-cdn.net/production/videos/snaptik_7504598365498314006.mp4" 
            className="w-full h-full object-cover rounded-xl"
            autoPlay muted loop playsInline
          />
        </SwiperSlide>

        <SwiperSlide style={{ width: '484.8px' }}>
          <video 
            src="https://servd-rise-atseven.b-cdn.net/production/videos/snaptik_7400486961338764577.mp4" 
            className="w-full h-full object-cover rounded-xl"
            autoPlay muted loop playsInline
          />
        </SwiperSlide>

        <SwiperSlide style={{ width: '484.8px' }}>
          <video 
            src="https://servd-rise-atseven.b-cdn.net/production/videos/snaptik_7493941779041946897.mp4" 
            className="w-full h-full object-cover rounded-xl"
            autoPlay muted loop playsInline
          />
        </SwiperSlide>

        <SwiperSlide style={{ width: '484.8px' }}>
          <video 
            src="https://servd-rise-atseven.b-cdn.net/production/videos/snaptik_7453111539353144609.mp4" 
            className="w-full h-full object-cover rounded-xl"
            autoPlay muted loop playsInline
          />
        </SwiperSlide>
        <SwiperSlide style={{ width: '484.8px' }}>
          <video 
            src="https://servd-rise-atseven.b-cdn.net/production/videos/snaptik_7509891084370070806.mp4" 
            className="w-full h-full object-cover rounded-xl"
            autoPlay muted loop playsInline
          />
        </SwiperSlide>
          </Swiper>
    </section>
  );
};

export default VidioSection;