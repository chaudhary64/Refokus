import { useRef } from "react";
import BlurCards from "@/components/cards/BlurCards";
import Marquees from "@/components/marquee/Marquees";
import Expander from "@/pages/about/components/Expander";
import Cards from "@/components/cards/Cards";
import VideoSources from "@/components/ui/VideoSources";
import Footer from "@/layout/Footer";
import { motion, useScroll, useTransform } from "framer-motion";
import { faqItems, statCards } from "@/data/about";
import { clientLogos } from "@/data/clients";
import { useAboutScrollAnimations } from "./useAboutScrollAnimations";
import { useWindowWidth } from "@/hooks/useWindowWidth";

const About = () => {



  const pinnedElem = useRef();
  const { scrollYProgress: scrollY } = useScroll();
  const { scrollYProgress: scrollYPinned } = useScroll({
    target: pinnedElem,
    offset: ["start end", "end start"],
  });

  // ImagesScrolling Info

  const screenWidth = useWindowWidth();

  const { image1Left, image1Scale, imageTop, image2Scale, image11Left, image11Top, image11Scale, image4Top, image4Scale, image5Top, image5Right, image5Scale, image6Left, image6Scale, image7Left, image7Top, image7Scale, image3Top, image9Top, image9Right, image10Top, image8Left, image12Left, para1, para2, para3, } = useAboutScrollAnimations(scrollY, screenWidth);

  // VideoHolder Width Increaser
  const holderWidth = useTransform(scrollYPinned, [0, 1], ["24%", "98%"]);
  const sideItemsScale = useTransform(scrollYPinned, [0, 1], [1, 0.7]);
  const sideRotation = useTransform(scrollYPinned, [0.15, 0.5], [0, 180]);

  return (
    <section className="h-fit w-full">
      <section
        id="ForwardThinking"
        className="h-[45vh] sm:h-[80vh] md:h-[95vh] lg:h-[115vh] w-full pt-10 pl-10 sm:p-20 text-7xl min-[410px]:text-8xl sm:text-9xl md:text-[150px] lg:text-[200px] leading-[0.75] tracking-wide text-white relative"
      >
        <p>Forward</p>
        <p>
          <span className="mr-2 sm:mr-6 lg:mr-0 tracking-[-15px] sm:tracking-[-50px]">
            --
          </span>{" "}
          Thinking
        </p>
        {/* ImageContainer */}
        <div className="absolute z-[-1] inset-0 overflow-hidden">
          <motion.img
            src="/assets/images/about/01.webp"
            style={{
              top: "1%",
              left: image1Left,
              scale: image1Scale,
            }}
            className="w-20 sm-custom:w-[90px] sm:w-36 md:w-44 lg:w-48 xl:w-52 rounded-md absolute"
            alt="01"
          />
          <motion.img
            src="/assets/images/about/02.webp"
            style={{
              top: imageTop,
              right: "4%",
              scale: image2Scale,
            }}
            className="w-14 sm-custom:w-[70px] sm:w-28 md:w-36 lg:w-40 xl:w-44 rounded-md absolute"
            alt="02"
          />
          <motion.img
            src="/assets/images/about/11.webp"
            style={{
              top: image11Top,
              left: image11Left,
              scale: image11Scale,
            }}
            className="w-14 sm-custom:w-[70px] sm:w-24 md:w-28 lg:w-32 xl:w-36 rounded-md absolute"
            alt="11"
          />
          <motion.img
            src="/assets/images/about/04.webp"
            style={{
              top: image4Top,
              left: "34%",
              scale: image4Scale,
            }}
            className="w-14 sm-custom:w-[70px] sm:w-24 md:w-28 lg:w-32 xl:w-36 rounded-md absolute"
            alt="04"
          />
          <motion.img
            src="/assets/images/about/05.webp"
            style={{
              top: image5Top,
              right: image5Right,
              scale: image5Scale,
            }}
            className="w-20 sm-custom:w-[90px] sm:w-36 md:w-44 lg:w-52 xl:w-56 rounded-md absolute"
            alt="05"
          />
          <motion.img
            src="/assets/images/about/06.webp"
            style={{
              left: image6Left,
              scale: image6Scale,
            }}
            className="w-14 sm-custom:w-[70px] sm:w-24 md:w-28 lg:w-36 xl:w-40 rounded-md absolute top-[68%] sm:top-[65%]"
            alt="06"
          />
          <motion.img
            src="/assets/images/about/07.webp"
            style={{
              top: image7Top,
              left: image7Left,
              scale: image7Scale,
            }}
            className="h-14 sm-custom:h-[70px] sm:h-[100px] md:h-28 lg:h-36 xl:w-40 rounded-md absolute"
            alt="07"
          />
        </div>
      </section>
      <section
        id="BlurCards"
        className="h-screen md:h-[110vh] lg:h-[140vh] xl:h-[160vh] w-full relative"
      >
        {statCards.map((data) => (
          <BlurCards key={data.id} {...data} screenWidth={screenWidth} />
        ))}
        {/* ImagesHolder */}
        <div className="inset-0 absolute z-1 ">
          <motion.img
            src="/assets/images/about/03.webp"
            style={{
              top: image3Top,
            }}
            className="w-16 sm-custom:w-20 md:w-24 lg:w-28 xl:w-36 absolute rounded-md left-[54.5%] sm-custom:left-[30%] sm:left-[40%] xl:left-[30%]"
            alt="03"
          />
          <motion.img
            src="/assets/images/about/09.webp"
            style={{
              top: image9Top,
              right: image9Right,
            }}
            className="h-24 sm-custom:h-28 md:h-32 lg:h-36 xl:h-[150px] absolute rounded-md"
            alt="09"
          />
          <motion.img
            src="/assets/images/about/10.webp"
            style={{
              top: image10Top,
            }}
            className="h-20 sm-custom:h-[85px] md:h-24 lg:h-28 xl:h-36 absolute rounded-md left-[35%] sm-custom:left-[55%] md:left-[54%] xl:left-[62%]"
            alt="10"
          />
          <motion.img
            src="/assets/images/about/08.webp"
            style={{
              left: image8Left,
            }}
            className="w-24 sm-custom:w-28 md:w-32 lg:w-36 xl:w-40 absolute rounded-md top-[76%] sm:top-[70%] md:top-[62%] xl:top-[70%]"
            alt="08"
          />
          <motion.img
            src="/assets/images/about/12.webp"
            style={{
              left: image12Left,
            }}
            className="w-28 sm-custom:w-32 md:w-36 lg:w-44 xl:w-56 absolute rounded-md top-[91%]"
            alt="12"
          />
        </div>
      </section>
      <section
        ref={pinnedElem}
        id="ExpandVideo"
        className="h-[90vh] sm:h-screen md:h-[150vh] lg:h-[300vh] w-full mt-24 sm:mt-28 md:mt-32 lg:mt-36 xl:mt-64 relative"
      >
        <div
          id="Holder"
          style={{ perspective: "3000px" }}
          // The value from top is same as the height of the Navbar
          className="h-[25%] sm-custom:h-[35%] sm:h-[35%] lg:h-[25%] w-full sticky top-[15vh] flex flex-nowrap justify-center items-center gap-1 overflow-clip"
        >
          <motion.img
            style={{ scale: sideItemsScale, rotateY: sideRotation }}
            className="h-[40%] shrink-0"
            src="/assets/images/about/13.webp"
            alt="13"
          />
          <motion.img
            style={{ scale: sideItemsScale, rotateY: sideRotation }}
            className="h-[65%] shrink-0"
            src="/assets/images/about/14.webp"
            alt="14"
          />
          <motion.div
            style={{ width: holderWidth }}
            className="h-full shrink-0 rounded-lg sm:rounded-2xl lg:rounded-3xl overflow-hidden"
          >
            <video
              autoPlay
              muted
              loop
              className="h-full w-full object-cover rounded-lg sm:rounded-2xl lg:rounded-3xl"
            >
              <VideoSources src="/assets/videos/AboutPageVideo" />
            </video>
          </motion.div>
          <motion.img
            style={{ scale: sideItemsScale, rotateY: sideRotation }}
            className="h-[65%] shrink-0"
            src="/assets/images/about/15.webp"
            alt="15"
          />
          <motion.img
            style={{ scale: sideItemsScale, rotateY: sideRotation }}
            className="h-[40%] shrink-0"
            src="/assets/images/about/16.webp"
            alt="16"
          />
        </div>
      </section>
      {/* Some Text */}
      <div className="mt-10 sm-custom:mt-12 sm:mt-16 md:mt-24 lg:mt-32 xl:mt-36 text-white text-2xl sm-custom:text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[90px] leading-none sm-custom:leading-none lg:leading-[0.9]">
        <motion.p style={{ paddingLeft: para1 }}>Design driven</motion.p>
        <motion.p style={{ paddingLeft: para2 }}>Technology empowered</motion.p>
        <motion.p style={{ paddingLeft: para3 }}>Human focused</motion.p>
      </div>
      <div
        style={{
          lineHeight: "1",
        }}
        className="mt-5 sm:mt-7 md:mt-9 lg:mt-12 text-xs sm-custom:text-sm sm:text-lg md:text-xl lg:text-2xl text-[#dbd9e0]  pl-10 flex justify-center gap-[7%]"
      >
        <p className="h-full max-w-[30%]">
          We believe that the synergy between design and technology is
          unprecedentedly sculpting our world, enhancing our lives, fuelling
          creativity, boosting efficiency, and constantly redefining the limits
          of what&apos;s possible.
        </p>
        <p className="h-full max-w-[30%]">
          This approach, combined with a human-focused mindset, results in the
          new breed of agency we are creating, one that delivers more value, in
          less time, and with a better experience for everyone involved.
        </p>
      </div>
      <section id="Steffi&Leo" className="mt-10 sm:mt-12 md:mt-14 lg:mt-16">
        <img
          className="h-28 sm-custom:h-32 sm:h-36 md:h-40 lg:h-52 xl:h-80 ml-8 lg:ml-10"
          src="/assets/images/about/17.webp"
          alt=""
        />
        <div className="mt-5 lg:mt-10 text-white px-10 lg:px-20 flex justify-between items-center">
          <p
            style={{ lineHeight: "0.9" }}
            className="text-sm sm-custom:text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl min-w-fit"
          >
            Steffi & Leo <br /> Refokus Founders
          </p>
          <p
            style={{ lineHeight: "0.9" }}
            className="text-[9px] sm-custom:text-xs sm:text-sm md:text-base lg:text-lg xl:text-2xl max-w-[65%]"
          >
            “Our goal is to create websites that tell stories, making them stand
            out in a digital world where uniqueness is increasingly rare.”
          </p>
        </div>
      </section>
      <section
        id="BrandMarquees"
        className="mt-10 sm:mt-12 md:mt-14 lg:mt-16 xl:mt-20 flex flex-col gap-1.5 sm:gap-2.5 md:gap-3 lg:gap-4 xl:gap-4.5"
      >
        <Marquees
          logos={clientLogos[0]}
        />
        <Marquees
          logos={clientLogos[1]}
          reverse
        />
      </section>
      <section
        id="Expander"
        className="h-fit w-[95%] mx-auto mt-10 sm:mt-12 md:mt-14 lg:mt-16"
      >
        {faqItems.map((data) => (
          <Expander key={data.id} {...data} />
        ))}
      </section>
      <Cards />
      <Footer />
    </section>
  );
};

export default About;
