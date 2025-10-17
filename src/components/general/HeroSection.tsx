import React from "react";
import Image from "next/image";
import { Button } from "../ui/button";

const HeroSection = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 justify-between items-center">
      <div className="text-white flex flex-col md:text-start text-center gap-5 items-center md:items-start">
        <span className="font-extrabold md:text-start text-center md:text-6xl text-4xl lg:text-8xl">
          Welcome To <br /> Debid
        </span>
        <span className="md:w-[60%] text-lg">
          Step into the next generation of bidding with Debid, a Web3-powered
          auction platform that gives you full control, transparency, and trust.
        </span>
        <Button variant={"default"} className="py-5 w-[90%] sm:w-[400px]">
          Explore Debid
        </Button>
      </div>
      <Image
        src={"/assets/hero.png"}
        alt="mascot"
        loading="lazy"
        height={700}
        width={700}
      />
    </div>
  );
};

export default HeroSection;
