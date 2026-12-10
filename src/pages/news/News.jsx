import { useEffect, useState } from "react";
import Para from "@/pages/news/components/Para";
import Cards from "@/components/cards/Cards";
import Footer from "@/layout/Footer";
import { IoIosSearch } from "react-icons/io";
import { newsItems } from "@/data/news";

const News = () => {
  const [active, setActive] = useState(false);
  const [allActive, setAllActive] = useState(true);
  const [artcileActive, setArticleActive] = useState(false);
  const [newsActive, setNewsActive] = useState(false);
  const [resourceActive, setResourceActive] = useState(false);

  const [input, setInput] = useState("");
  const [grid, setGrid] = useState(false);
  function search(items) {
    let arr = [...items];
    return arr.filter((item) => {
      return item.category.toLowerCase().includes(input.trim().toLowerCase());
    });
  }
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) setGrid(false);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <div className="h-fit w-[95%] mx-auto my-16 pr-10 flex justify-between items-center bg-black text-white">
        <p className="text-lg sm:text-4xl md:text-6xl lg:text-[120px] leading-none font-[Satoshi-Regular]">
          NEWS
        </p>
        <p className="text-xs sm:text-lg md:text-xl lg:text-2xl tracking-widest">
          Web Design, Webflow Development, <br /> Agency Life and more news and
          insights <br /> from Refokus Team.
        </p>
      </div>
      <div className="h-fit w-[95%] mx-auto py-5 pr-5 md:pr-10 border-t border-[#3e3e46] flex justify-between items-center relative">
        {/* LeftPart */}
        <span className="max-[440px]:hidden inline-block h-fit w-fit relative">
          <IoIosSearch
            className={`${
              active ? "text-[#A88BF7]" : "text-[#d7d7dc]"
            } max-[440px]:h-2.5 h-3 sm:h-4 absolute left-[12.5%] top-1/2 -translate-y-1/2 -translate-x-1/2 pointer-events-none`}
          />
          <input
            onFocus={() => setActive(true)}
            onBlur={() => setActive(false)}
            onChange={(e) => setInput(e.target.value)}
            style={{
              transition: "border 0.5s linear",
              border: active ? "2px solid #A88BF7" : "2px solid transparent",
              outline: "none",
            }}
            className="rounded-full lg:py-0.5 pl-[25%] pr-0.5 sm:pr-8 md:pr-12 bg-[#3E3E46] text-sm sm:text-base md:text-lg tracking-wider leading-none text-[#d7d7dc]"
            type="text"
            placeholder="Search Something"
          />
        </span>
        {/* RightPart */}
        <span className="h-fit w-fit sm:w-fit flex items-center max-sm:justify-between gap-5 md:gap-16 text-sm sm:text-base md:text-lg tracking-wider">
          <div className="h-fit w-fit flex justify-center items-center gap-3">
            <span
              onClick={() => {
                setInput("");
                setAllActive(true);
                setArticleActive(false);
                setNewsActive(false);
                setResourceActive(false);
              }}
              className={`${
                allActive ? "bg-white" : "bg-[#3E3E46] text-[#bdbddc]"
              } px-2.5 sm:px-3.5 py-0.5 min-[470px]:py-1 sm:py-1.5 leading-none rounded-full cursor-grab`}
            >
              All
            </span>
            <span
              onClick={() => {
                if (!grid) {
                  setInput("Article");
                  setArticleActive(true);
                  setNewsActive(false);
                  setResourceActive(false);
                  setAllActive(false);
                }
              }}
              style={{
                transition: "background-color 0.7s ease",
              }}
              className={`${
                artcileActive ? "bg-white" : "bg-[#3E3E46] text-[#bdbddc]"
              } px-2.5 sm:px-3.5 py-0.5 min-[470px]:py-1 sm:py-1.5 leading-none rounded-full cursor-grab`}
            >
              Article
            </span>
            <span
              onClick={() => {
                if (!grid) {
                  setInput("News");
                  setNewsActive(true);
                  setArticleActive(false);
                  setResourceActive(false);
                  setAllActive(false);
                }
              }}
              style={{
                transition: "background-color 0.7s 0.15s ease",
              }}
              className={`${
                newsActive ? "bg-white" : "bg-[#3E3E46] text-[#bdbddc]"
              } px-2.5 sm:px-3.5 py-0.5 min-[470px]:py-1 sm:py-1.5 leading-none rounded-full cursor-grab`}
            >
              News
            </span>
            <span
              onClick={() => {
                if (!grid) {
                  setInput("Resource");
                  setResourceActive(true);
                  setNewsActive(false);
                  setArticleActive(false);
                  setAllActive(false);
                }
              }}
              style={{
                transition: "background-color 0.7s 0.3s ease",
              }}
              className={`${
                resourceActive ? "bg-white" : "bg-[#3E3E46] text-[#bdbddc]"
              } px-2.5 sm:px-3.5 py-0.5 min-[470px]:py-1 sm:py-1.5 leading-none rounded-full cursor-grab`}
            >
              Resource
            </span>
          </div>
          <div className="text-white hidden md:flex items-center gap-3">
            <p
              onClick={() => {
                setGrid(false);
              }}
              className={`leading-none ${grid ? "" : "border-b"} cursor-grab`}
            >
              List
            </p>
            <p
              onClick={() => {
                setGrid(true);
                setArticleActive(false);
                setNewsActive(false);
                setResourceActive(false);
                setAllActive(true);
              }}
              className={`leading-none ${grid ? "border-b" : ""} cursor-grab`}
            >
              Grid
            </p>
          </div>
        </span>
        {/* Dot at upper Side */}
        <span className="h-1.5 w-1.5 rounded-full absolute bg-white top-[-10px] left-1 -translate-y-full"></span>
      </div>
      {/* Para */}
      <section
        className={`h-fit w-[95%] mx-auto ${
          grid ? "grid grid-cols-3 gap-[0px_3%]" : "flex flex-col"
        }`}
      >
        {grid ? (
          <>
            <section>
              {newsItems.map(
                (item) =>
                  item.category === "Article" && (
                    <Para key={item.id} {...item} grid={grid} />
                  )
              )}
            </section>
            <section>
              {newsItems.map(
                (item) =>
                  item.category === "News" && (
                    <Para key={item.id} {...item} grid={grid} />
                  )
              )}
            </section>
            <section>
              {newsItems.map(
                (item) =>
                  item.category === "Resource" && (
                    <Para key={item.id} {...item} grid={grid} />
                  )
              )}
            </section>
          </>
        ) : (
          <>
            {search(newsItems).map((item) => (
              <Para key={item.id} {...item} grid={grid} />
            ))}
          </>
        )}
      </section>

      <Cards />
      <Footer />
    </>
  );
};

export default News;
