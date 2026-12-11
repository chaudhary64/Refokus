import Marquees from "@/components/marquee/Marquees";
import OverviewWork from "@/pages/home/components/OverviewWork";
import Button from "@/components/ui/Button";
import VideoSources from "@/components/ui/VideoSources";
import { Link } from "react-router-dom";
import Cards from "@/components/cards/Cards";
import Footer from "@/layout/Footer";
import { motion, useScroll } from "framer-motion";
import { awardLogos, clientLogos } from "@/data/clients";
import { overviewProjects } from "@/data/home";
import { useHomeScrollAnimations } from "./useHomeScrollAnimations";
import { useWindowWidth } from "@/hooks/useWindowWidth";

const Home = () => {




  const { scrollYProgress: scroll } = useScroll();

  const screenWidth = useWindowWidth();

  const { videoElem, leftImageX, leftImageY, rightImageX, rightImageY } = useHomeScrollAnimations(scroll, screenWidth);

  return (
    <>
      <section className="h-fit w-[95%] mx-auto pt-8 sm:pt-10 md:pt-14 xl:pt-20 text-white">
        <span
          style={{ lineHeight: "0.95" }}
          className="inline-block h-fit w-fit text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-9xl tracking-wider"
        >
          <div className="overflow-hidden">
            <motion.p
              initial={{ top: 200 }}
              animate={{ top: 0 }}
              transition={{ duration: 1.2 }}
              className="relative pl-10 sm:pl-14 xl:pl-20"
            >
              We Develop
            </motion.p>
          </div>
          <div className="overflow-hidden">
            <motion.p
              initial={{ top: 200 }}
              animate={{ top: 0 }}
              transition={{ duration: 1.2, delay: 0.3 }}
              className="relative pl-20 sm:pl-28 xl:pl-40"
            >
              <span
                style={{
                  color: "transparent",
                  background:
                    "linear-gradient(90deg, rgba(255,255,255,1) 0%, rgba(238,35,192,1) 40%, rgba(238,32,215,1) 60%, rgba(0,212,255,1) 100%)",
                  backgroundClip: "text",
                }}
                className="inline-block h-fit text-transparent"
              >
                amazing&nbsp;
              </span>
              websites
            </motion.p>
          </div>
          <div className="overflow-hidden">
            <motion.p
              initial={{ top: 200 }}
              animate={{ top: 0 }}
              transition={{ duration: 1.2, delay: 0.6 }}
              className="relative pl-[125px] sm:pl-[170px] xl:pl-[250px]"
            >
              for your&nbsp;
              <span
                style={{
                  color: "transparent",
                  background:
                    "linear-gradient(90deg, rgba(245,18,98,1) 0%, rgba(238,35,192,1) 40%, rgba(216,32,238,1) 60%, rgba(0,212,255,1) 100%)",
                  backgroundClip: "text",
                }}
                className="inline-block h-fit text-transparent"
              >
                business
              </span>
              <span></span>
            </motion.p>
          </div>
        </span>
        <span className="mt-3 sm:mt-5 md:mt-7 lg:mt-9 xl:mt-20 text-[8px] sm:text-[10px] md:text-xs lg:text-sm xl:text-lg inline-block h-fit w-full tracking-wider overflow-hidden">
          <motion.p
            initial={{ top: 200 }}
            animate={{ top: 0 }}
            transition={{ duration: 1.2, delay: 0.7 }}
            className="text-center relative"
          >
            Refokus is a forward-thinking web agency that combines Web Design,
            Webflow Development, and Creative Development to create cool
            websites that help brands position themselves as market leaders.
          </motion.p>
        </span>
      </section>
      <section
        id="BrandMarquees"
        className="mt-8 sm:mt-10 md:mt-14 xl:mt-20 flex flex-col gap-2 sm:gap-4 xl:gap-6"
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
        id="overviewWork"
        className="h-fit w-[95%] mx-auto mt-8 sm:mt-10 md:mt-14 xl:mt-20 flex flex-col gap-6 sm:gap-8 md:gap-9 lg:gap-11 xl:gap-12 items-center"
      >
        {overviewProjects.map((data) => (
          <OverviewWork key={data.id} {...data} />
        ))}
      </section>
      <div className="h-fit w-fit mx-auto mt-6 sm:mt-8 md:mt-9 lg:mt-11 xl:mt-12">
        <Link to="/work">
          <Button text={"View All Work"} bgColor="transparent" />
        </Link>
      </div>
      <Marquees
        awards={awardLogos}
      />
      {/* ForwardThinking */}
      <section className="h-fit w-[95%] mx-auto mt-12 sm:mt-24 md:mt-28 lg:mt-32 xl:mt-36 flex flex-col md:flex-row gap-5 justify-evenly text-white relative">
        <div>
          <pre
            style={{
              lineHeight: "0.8",
            }}
            className="h-fit w-fit mx-auto text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-[GreyQo-Regular] tracking-wider"
          >
            Forward Thinking
          </pre>
          <p
            style={{
              lineHeight: "1",
            }}
            className="mt-4 md:mt-8 xl:mt-14 xl:pl-20 text-sm sm:text-base md:text-base xl:text-xl text-center tracking-wider"
          >
            Redefining the creative world with design, innovation, and
            forward-thinking as a leading Webflow Agency.
          </p>
          <div className="h-fit w-fit mx-auto xl:pl-20 mt-3 lg:mt-4 xl:mt-5">
            <Button text={"News & Insights"} bgColor="transparent" />
          </div>
        </div>
        <motion.div
          style={{ y: videoElem }}
          className="mx-auto w-32 sm:w-40 md:w-64 lg:w-72 xl:w-96"
        >
          <video
            autoPlay
            muted
            loop
            className="w-32 sm:w-40 md:w-64 lg:w-72 xl:w-96 object-cover rounded-md sm:rounded-lg md:rounded-xl xl:rounded-2xl"
          >
            <VideoSources src="/assets/videos/Refokus-2022" />
          </video>
          <p
            style={{
              lineHeight: "1",
            }}
            className="mt-3 text-white text-xs sm:text-sm md:text-base xl:text-xl text-center tracking-wider"
          >
            Refokus 2022 Offsite Where Work Meets Play, Innovation, and Homemade
            Pasta.
          </p>
        </motion.div>
      </section>
      <section className="h-[45vh] sm-custom:h-[50vh] sm:h-[55vh] md:h-[60vh] lg:h-[65vh] xl:h-[70vh] w-[95%] mx-auto mt-12 sm:mt-16 lg:mt-11 xl:mt-12 mb-[-8vh] sm:mb-[-16vh] xl:mb-[-30vh] text-white relative">
        <motion.div
          style={{ y: leftImageY, x: leftImageX }}
          className="w-28 sm-custom:w-32 sm:w-36 md:w-40 lg:w-44 xl:w-60 absolute left-[7%] sm-custom:left-[3%] top-0"
        >
          <img
            className="w-24 sm-custom:w-28 sm:w-36 md:w-40 lg:w-44 xl:w-60 mx-auto rounded-lg xl:rounded-2xl"
            src="/assets/images/about/03.webp"
            alt=""
          />
          <p
            style={{
              lineHeight: "1",
            }}
            className="mt-2 text-center text-xs sm-custom:text-sm md:text-base xl:text-lg tracking-wider"
          >
            Why Refokus is the Best Partner to Build Your <br /> Venture Capital
            Website
          </p>
        </motion.div>
        <motion.div
          style={{ y: rightImageY, x: rightImageX }}
          className="w-32 sm-custom:w-36 sm:w-44 md:w-48 lg:w-52 xl:w-80 absolute right-[3%] bottom-0"
        >
          <img
            className="w-28 sm-custom:w-36 sm:w-44 md:w-48 lg:w-52 xl:w-80 mx-auto rounded-lg xl:rounded-2xl"
            src="/assets/images/home/webflow-enterprise-partner.webp"
            alt=""
          />
          <p
            style={{
              lineHeight: "1",
            }}
            className="mt-2 text-center text-xs sm-custom:text-sm md:text-base xl:text-lg tracking-wider"
          >
            Webflow Agency Case Study of Refokus as a leading <br /> Webflow
            Enterprise Partner
          </p>
        </motion.div>
      </section>
      <Cards />
      <Footer />
    </>
  );
};

export default Home;
