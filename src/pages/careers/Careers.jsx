import Positions from "@/pages/careers/components/Positions";
import Footer from "@/layout/Footer";

const Careers = () => {
  return (
    <>
      <p className="w-[95%] mx-auto my-20 pr-10 text-9xl text-end text-white">
        Careers
      </p>
      <section className="mb-14">
        <Positions title="Operations" role="Senior Project Manager" />
        <Positions title="Development" role="Webflow Developer" />
      </section>
      <Footer />
    </>
  );
};

export default Careers;
