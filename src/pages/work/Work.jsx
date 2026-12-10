import { useState } from "react";
import Marquees from "@/components/marquee/Marquees";
import SliderSection from "@/pages/work/components/SliderSection";
import Cards from "@/components/cards/Cards";
import Footer from "@/layout/Footer";
import ScrollImages from "@/pages/work/components/ScrollImages";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { awardLogos, clientLogos } from "@/data/clients";
import { archiveImages } from "@/data/work";
import { useWindowWidth } from "@/hooks/useWindowWidth";

const Work = () => {



  const [images, setImages] = useState(archiveImages);
  const { scrollYProgress } = useScroll();

  const screenWidth = useWindowWidth();

  useMotionValueEvent(scrollYProgress, "change", () => {
    showImages();
  });

  const showImages = () => {
    let scroll = scrollYProgress.get() * 100;
    if (screenWidth < 590) {
      return setImages((prevImages) => {
        return prevImages.map((image) => {
          if (scroll >= 0 && scroll < 0.58) {
            return { ...image, display: "none" };
          } else if (image.id === 1 && scroll >= 0.58) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 2 && scroll <= 1.16) {
            return { ...image, display: "none" };
          } else if (image.id === 2 && scroll >= 1.16) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 3 && scroll <= 1.74) {
            return { ...image, display: "none" };
          } else if (image.id === 3 && scroll >= 1.74) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 4 && scroll <= 2.32) {
            return { ...image, display: "none" };
          } else if (image.id === 4 && scroll >= 2.32) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 5 && scroll <= 2.9) {
            return { ...image, display: "none" };
          } else if (image.id === 5 && scroll >= 2.9) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 6 && scroll <= 3.48) {
            return { ...image, display: "none" };
          } else if (image.id === 6 && scroll >= 3.48) {
            return { ...image, display: "inline-block" };
          } else {
            return image;
          }
        });
      });
    } else if (screenWidth >= 590 && screenWidth < 640) {
      // Tablet (md: 768px and above in Tailwind)
      return setImages((prevImages) => {
        return prevImages.map((image) => {
          if (scroll >= 0 && scroll < 0.93) {
            return { ...image, display: "none" };
          } else if (image.id === 1 && scroll >= 0.93) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 2 && scroll <= 1.86) {
            return { ...image, display: "none" };
          } else if (image.id === 2 && scroll >= 1.86) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 3 && scroll <= 2.79) {
            return { ...image, display: "none" };
          } else if (image.id === 3 && scroll >= 2.79) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 4 && scroll <= 3.72) {
            return { ...image, display: "none" };
          } else if (image.id === 4 && scroll >= 3.72) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 5 && scroll <= 4.65) {
            return { ...image, display: "none" };
          } else if (image.id === 5 && scroll >= 4.65) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 6 && scroll <= 5.58) {
            return { ...image, display: "none" };
          } else if (image.id === 6 && scroll >= 5.58) {
            return { ...image, display: "inline-block" };
          } else {
            return image;
          }
        });
      });
    } else if (screenWidth >= 640 && screenWidth < 768) {
      // Tablet (md: 768px and above in Tailwind)
      return setImages((prevImages) => {
        return prevImages.map((image) => {
          if (scroll >= 0 && scroll < 1.47) {
            return { ...image, display: "none" };
          } else if (image.id === 1 && scroll >= 1.47) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 2 && scroll <= 2.94) {
            return { ...image, display: "none" };
          } else if (image.id === 2 && scroll >= 2.94) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 3 && scroll <= 3) {
            return { ...image, display: "none" };
          } else if (image.id === 3 && scroll >= 3) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 4 && scroll <= 4.41) {
            return { ...image, display: "none" };
          } else if (image.id === 4 && scroll >= 4.41) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 5 && scroll <= 5.88) {
            return { ...image, display: "none" };
          } else if (image.id === 5 && scroll >= 5.88) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 6 && scroll <= 6.35) {
            return { ...image, display: "none" };
          } else if (image.id === 6 && scroll >= 6.35) {
            return { ...image, display: "inline-block" };
          } else {
            return image;
          }
        });
      });
    } else if (screenWidth >= 768 && screenWidth < 1024) {
      // Tablet (md: 768px and above in Tailwind)
      return setImages((prevImages) => {
        return prevImages.map((image) => {
          if (scroll >= 0 && scroll < 1.49) {
            return { ...image, display: "none" };
          } else if (image.id === 1 && scroll >= 1.49) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 2 && scroll <= 2.98) {
            return { ...image, display: "none" };
          } else if (image.id === 2 && scroll >= 2.98) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 3 && scroll <= 4.47) {
            return { ...image, display: "none" };
          } else if (image.id === 3 && scroll >= 4.47) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 4 && scroll <= 5.96) {
            return { ...image, display: "none" };
          } else if (image.id === 4 && scroll >= 5.96) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 5 && scroll <= 7.45) {
            return { ...image, display: "none" };
          } else if (image.id === 5 && scroll >= 7.45) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 6 && scroll <= 8.94) {
            return { ...image, display: "none" };
          } else if (image.id === 6 && scroll >= 8.94) {
            return { ...image, display: "inline-block" };
          } else {
            return image;
          }
        });
      });
    } else if (screenWidth >= 1024 && screenWidth < 1280) {
      // Desktop (lg: 1024px and above in Tailwind)
      return setImages((prevImages) => {
        return prevImages.map((image) => {
          if (scroll >= 0 && scroll < 1.5) {
            return { ...image, display: "none" };
          } else if (image.id === 1 && scroll >= 1.5) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 2 && scroll <= 3) {
            return { ...image, display: "none" };
          } else if (image.id === 2 && scroll >= 3) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 3 && scroll <= 4.5) {
            return { ...image, display: "none" };
          } else if (image.id === 3 && scroll >= 4.5) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 4 && scroll <= 6) {
            return { ...image, display: "none" };
          } else if (image.id === 4 && scroll >= 6) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 5 && scroll <= 7.5) {
            return { ...image, display: "none" };
          } else if (image.id === 5 && scroll >= 7.5) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 6 && scroll <= 9) {
            return { ...image, display: "none" };
          } else if (image.id === 6 && scroll >= 9) {
            return { ...image, display: "inline-block" };
          } else {
            return image;
          }
        });
      });
    } else {
      // For any other large screen size screenWidth >= 1280
      return setImages((prevImages) => {
        return prevImages.map((image) => {
          if (scroll >= 0 && scroll < 1.48) {
            return { ...image, display: "none" };
          } else if (image.id === 1 && scroll >= 1.48) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 2 && scroll <= 2.98) {
            return { ...image, display: "none" };
          } else if (image.id === 2 && scroll >= 2.98) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 3 && scroll <= 4.8) {
            return { ...image, display: "none" };
          } else if (image.id === 3 && scroll >= 4.8) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 4 && scroll <= 5.8) {
            return { ...image, display: "none" };
          } else if (image.id === 4 && scroll >= 5.8) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 5 && scroll <= 7.3) {
            return { ...image, display: "none" };
          } else if (image.id === 5 && scroll >= 7.3) {
            return { ...image, display: "inline-block" };
          } else if (image.id === 6 && scroll <= 8.8) {
            return { ...image, display: "none" };
          } else if (image.id === 6 && scroll >= 8.8) {
            return { ...image, display: "inline-block" };
          } else {
            return image;
          }
        });
      });
    }
  };
  return (
    <>
      <section className="h-fit w-full xl:py-5 mt-2 sm-custom:mt-3 sm:mt-9 md:mt-10 flex flex-col items-center gap-1 sm-custom:gap-3 sm:gap-3.5 lg:gap-4 xl:gap-10 relative overflow-hidden">
        <p
          style={{
            lineHeight: "0.8",
          }}
          className="text-[150px] sm-custom:text-[210px] sm:text-[260px] md:text-[310px] lg:text-[410px] xl:text-[560px] font-[Raleway-Medium] text-white font-thin tracking-tight select-none overflow-hidden"
        >
          work
        </p>
        <p className="text-sm sm-custom:text-base sm:text-lg md:text-xl xl:text-2xl tracking-wider sm-custom:tracking-widest text-[#646464] font-[SmoochSans-Light]">
          Web Design, Webflow Development, Creative Development
        </p>
        {/* Rendering the images on scroll */}
        {images.map((image) => (
          <ScrollImages
            key={Math.random()}
            src={image.src}
            display={image.display}
            top={image.top}
            left={image.left}
          />
        ))}
      </section>
      <Marquees
        awards={awardLogos}
      />
      <SliderSection screenWidth={screenWidth} />
      <section
        id="BrandMarquees"
        className="mt-10 sm:mt-12 md:mt-14 lg:mt-16 xl:mt-20 sm:mb-[-5vh] md:mb-[-10vh] xl:mb-[-15vh] flex flex-col gap-1.5 sm:gap-2.5 md:gap-3 lg:gap-4 xl:gap-5"
      >
        <Marquees
          logos={clientLogos[0]}
        />
        <Marquees
          logos={clientLogos[1]}
          reverse
        />
      </section>
      <Cards />
      <Footer />
    </>
  );
};

export default Work;
