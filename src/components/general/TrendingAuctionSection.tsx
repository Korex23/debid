"use client";

import React, { useRef } from "react";
import AuctionCard from "./Cards/AuctionCard";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import SectionHeaders from "./SectionHeaders";
import { dummyAuctions } from "@/data/dummyData";

const TrendingAuctionSection = () => {
  const plugin = useRef(Autoplay({ delay: 1000, stopOnInteraction: true }));

  return (
    <div>
      <div>
        <SectionHeaders text="Trending Auctions" />
      </div>

      <Carousel
        plugins={[plugin.current]}
        className="w-full"
        onMouseEnter={plugin.current.stop}
        onMouseLeave={plugin.current.reset}
      >
        <CarouselContent className="gap-4 sm:gap-6 md:gap-8">
          {dummyAuctions.map((data, index) => (
            <CarouselItem
              key={index}
              className="
                basis-[85%]
                sm:basis-[45%]
                md:basis-[30%]
                lg:basis-1/4
              "
            >
              <div className="p-2 sm:p-3 md:p-4">
                <AuctionCard {...data} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};

export default TrendingAuctionSection;
