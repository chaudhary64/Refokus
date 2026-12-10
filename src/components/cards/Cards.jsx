import Card from "@/components/cards/Card";
import { cardItems } from "@/data/cards";

const Cards = () => {

  return (
    <section
      id="CardHolder"
      className={`h-[40vh] sm:h-[45vh] md:h-[50vh] lg:h-[55vh] w-[95%] mx-auto mt-20 sm-custom:mt-24 sm:mt-36 md:mt-40 lg:mt-48 xl:mt-72 flex gap-1.5`}
    >
      {cardItems.map((card) => {
        return (
          <Card
            key={card.id}
            id={card.id}
            heading={card.heading}
            text={card.text}
            footer={card.footer}
            header={card.header}
            button={card.button}
            width={card.width}
          />
        );
      })}
    </section>
  );
};

export default Cards;
