import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import VideoSources from "@/components/ui/VideoSources";

const VideoSlides = ({ src, id, videoSlidesControls, play }) => {
  const videoElem = useRef(null);
  useEffect(
    () =>
      (function () {
        play ? videoElem.current.play() : videoElem.current.pause();
      })(),
    [play]
  );
  return (
    <>
      <motion.video
        ref={videoElem}
        animate={videoSlidesControls}
        id={id}
        autoPlay={play}
        loop
        muted
        className="h-full w-full pointer-events-none object-cover rounded-lg md:rounded-xl lg:rounded-2xl"
      >
        <VideoSources src={src} />
      </motion.video>
    </>
  );
};

export default VideoSlides;
