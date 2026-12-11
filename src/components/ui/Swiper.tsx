import type { ReactNode } from "react";
import "swiper/css";
import { Swiper as SwiperComponent } from "swiper/react";

interface SwiperProps {
  children: ReactNode;
  slidesPerView?: number;
  slidesPerViewTablet?: number;
  slidesPerViewDesktop?: number;
}

export default function Swiper({
  children,
  slidesPerView = 1,
  slidesPerViewTablet = 2,
  slidesPerViewDesktop = 4,
}: SwiperProps) {
  return (
    <SwiperComponent
      slidesPerView={slidesPerView}
      spaceBetween={16}
      breakpoints={{
        640: {
          slidesPerView: slidesPerViewTablet,
          spaceBetween: 20,
        },
        1024: {
          slidesPerView: slidesPerViewDesktop,
          spaceBetween: 24,
        },
      }}
      grabCursor
      watchOverflow
      style={{ width: "100%", minWidth: 0 }}
    >
      {children}
    </SwiperComponent>
  );
}
