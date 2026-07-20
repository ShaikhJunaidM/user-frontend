import { cards } from "@/data/cards";
import Carousel from "../features/Carousel";

const CardCarousel = () => {
  return (
    <>
      <Carousel items={cards} />
    </>
  );
};

export default CardCarousel;
