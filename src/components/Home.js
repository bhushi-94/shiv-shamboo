import { useKeenSlider } from "keen-slider/react";
import "keen-slider/keen-slider.min.css";

import AboutUs from "./AboutUs";
import Header from "./Header";
import HomeContent from "./HomeContent";
import Vision from "./Vision";
import TempleInfo from "./TempleInfo";
import FooterSr from "./FooterSr";
import HeroImage from "./HeroImage";
import ActivityServices from "./ActivityServices";
import ReligiousFunctions from "./ReligiousFunctions";
import Trustee from "./Trustee";

function Home() {
  // Autoplay plugin for Keen Slider
  const autoplay = (slider) => {
    let timeout;
    let mouseOver = false;

    function clearNextTimeout() {
      clearTimeout(timeout);
    }

    function nextTimeout() {
      clearTimeout(timeout);

      if (mouseOver) return;

      timeout = setTimeout(() => {
        slider.next();
      }, 1500);
    }

    slider.on("created", () => {
      slider.container.addEventListener("mouseover", () => {
        mouseOver = true;
        clearNextTimeout();
      });

      slider.container.addEventListener("mouseout", () => {
        mouseOver = false;
        nextTimeout();
      });

      nextTimeout();
    });

    slider.on("dragStarted", clearNextTimeout);
    slider.on("animationEnded", nextTimeout);
    slider.on("updated", nextTimeout);
  };

  const [sliderRef] = useKeenSlider(
    {
      loop: true,
      mode: "free-snap",
      slides: {
        perView: 1.2,
        spacing: 15,
        origin: "center",
      },
      animation: { duration: 400 },
    },
    [autoplay],
  );

  const importAll = (r) => r.keys().map(r);

  const slides = importAll(
    require.context("../slideImg", false, /\.(png|jpe?g|webp)$/),
  );

  return (
    <div className="bg-[#FFF8E7]">
      <Header />

      <HeroImage />

      <div
        ref={sliderRef}
        className="keen-slider mt-8 max-w-full md:max-w-3xl mx-auto px-4"
      >
        {slides.map((img, index) => (
          <div
            key={index}
            className="keen-slider__slide flex items-center justify-center h-[180px] sm:h-[220px] md:h-[300px]"
          >
            <img
              src={img}
              alt={`slide-${index}`}
              className="w-full h-full object-contain bg-white rounded-lg"
            />
          </div>
        ))}
      </div>

      <HomeContent />

      <AboutUs />

      <Vision />

      <TempleInfo />

      <ActivityServices />

      <ReligiousFunctions />

      <Trustee />

      <FooterSr />
    </div>
  );
}

export default Home;
