import { useState } from "react";
import Slides from "@/pages/work/components/Slides";
import VideoSlides from "@/pages/work/components/VideoSlides";
import {
  motion,
  useTransform,
  useMotionValue,
  useAnimation,
} from "framer-motion";
import { archiveProjects } from "@/data/work";

const SliderSection = ({ screenWidth }) => {

  const [videoData, setVideoData] = useState([
    {
      id: 1,
      src: "/assets/videos/Arqitel.webm",
      play: false,
    },
    {
      id: 2,
      src: "/assets/videos/Cula.mp4",
      play: false,
    },
    {
      id: 3,
      src: "/assets/videos/LayoutLand.mp4",
      play: false,
    },
    {
      id: 4,
      src: "/assets/videos/TTR.webm",
      play: false,
    },
    {
      id: 5,
      src: "/assets/videos/Maniv.mp4",
      play: false,
    },
    {
      id: 6,
      src: "/assets/videos/Singularity.webm",
      play: false,
    },
    {
      id: 7,
      src: "/assets/videos/LikeMagic.webm",
      play: false,
    },
    {
      id: 8,
      src: "/assets/videos/Silvr.webm",
      play: false,
    },
    {
      id: 9,
      src: "/assets/videos/Rainfall.webm",
      play: false,
    },
    {
      id: 10,
      src: "/assets/videos/Intenseye.webm",
      play: false,
    },
    {
      id: 11,
      src: "/assets/videos/Remind.webm",
      play: false,
    },
    {
      id: 12,
      src: "/assets/videos/Summon.webm",
      play: false,
    },
    {
      id: 13,
      src: "/assets/videos/Jungle.webm",
      play: false,
    },
    {
      id: 14,
      src: "/assets/videos/CandidHealth.webm",
      play: false,
    },
    {
      id: 15,
      src: "/assets/videos/Yahoo.webm",
      play: false,
    },
    {
      id: 16,
      src: "/assets/videos/YIR2022.webm",
      play: false,
    },
    {
      id: 17,
      src: "/assets/videos/YIR2021.webm",
      play: false,
    },
    {
      id: 18,
      src: "/assets/videos/Showcase.mp4",
      play: false,
    },
    {
      id: 19,
      src: "/assets/videos/Weglot.webm",
      play: false,
    },
    {
      id: 20,
      src: "/assets/videos/RocketChat.webm",
      play: false,
    },
  ]);
  const Wrappercontrols = useAnimation();
  const videoSlidesControls = useAnimation();

  // This function is used to move the video wrapper to the corresponding slide and it was called in the Slides component so we need to pass it as a prop to the Slides component
  const MoveVideoWrapper = async (id) => {
    if (screenWidth < 590) {
      await Wrappercontrols.start({
        top: `${id * 25}vh`,
      });
    } else if (screenWidth >= 590 && screenWidth < 640) {
      await Wrappercontrols.start({
        top: `${id * 25}vh`,
      });
    } else if (screenWidth >= 640 && screenWidth < 768) {
      await Wrappercontrols.start({
        top: `${id * 20}vh`,
      });
    } else if (screenWidth >= 768 && screenWidth < 1024) {
      await Wrappercontrols.start({
        top: `${id * 25}vh`,
      });
    } else if (screenWidth >= 1024 && screenWidth < 1280) {
      await Wrappercontrols.start({
        top: `${id * 30}vh`,
      });
    } else {
      await Wrappercontrols.start({
        top: `${id * 35}vh`,
      });
    }
    videoSlidesControls.start(
      { y: `-${(id - 1) * 100}%` },
      { duration: 0.25, ease: "easeInOut" }
    );
  };

  const opacityController = (num) => {
    Wrappercontrols.start({
      opacity: num,
      transition: { duration: 0.6, ease: [0.86, 0, 0.07, 1] },
    });
  };

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const xMoveVideoWrapper = useTransform(x, [-0.5, 0, 0.5], [-100, 0, 100]);
  const yMoveVideoWrapper = useTransform(
    y,
    [-0.5, 0, 0.5],
    ["-150%", "-100%", "-50%"]
  );

  return (
    <section
      id="sliderSection"
      className="w-full mt-10 md:mt-12 lg:mt-14 xl:mt-20 relative"
    >
      <div className="slidesContainer">
        {archiveProjects.map((slide) => {
          return (
            <Slides
              key={slide.id}
              id={slide.id}
              heading={slide.heading}
              description={slide.description}
              caseStudy={slide.caseStudy}
              bgColor={slide.bgColor}
              MoveVideoWrapper={MoveVideoWrapper}
              setVideoData={setVideoData}
              opacityController={opacityController}
              x={x}
              y={y}
            />
          );
        })}
      </div>
      <span
        id="videoSlidesWrapper"
        className="inline-block absolute inset-0 pointer-events-none"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={Wrappercontrols}
          id="videoSlidesWrapperContainer"
          style={{
            x: xMoveVideoWrapper,
            y: yMoveVideoWrapper,
          }}
          className="h-[25vh] sm:h-[20vh] md:h-[25vh] lg:h-[30vh] xl:h-[35vh] w-fit absolute left-[30%] top-[25vh] sm:top-[20vh] md:top-[25vh] lg:top-[35vh] xl:top-[35vh] flex flex-col pointer-events-none rounded-lg md:rounded-xl lg:rounded-2xl overflow-hidden"
        >
          {videoData.map((item) => {
            return (
              <VideoSlides
                key={item.id}
                id={item.id}
                src={item.src}
                videoSlidesControls={videoSlidesControls}
                play={item.play}
              />
            );
          })}
        </motion.div>
      </span>
    </section>
  );
};

export default SliderSection;
