import React from "react";
import { Card } from "../ui/card";
import SectionHeaders from "./SectionHeaders";
import Image from "next/image";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";

const HottestAuction = () => {
  return (
    <>
      <SectionHeaders text="Hottest Auction" />
      <Card className="flex md:flex-row gap-6 p-6 w-full max-w-5xl mx-auto bg-black text-white border-white/20">
        <div className="flex-shrink-0">
          <Image
            src={"/assets/bubble.png"}
            alt="Bubble Domain"
            width={400}
            height={400}
            className="rounded-lg"
            loading="lazy"
          />
        </div>

        {/* Right side - Content */}
        <div className="flex flex-col flex-1 justify-between">
          <div>
            <span className="text-primary text-sm font-medium">Domain</span>
            <h2 className="text-3xl font-bold mt-2 mb-4">Bubble Domain</h2>
            <p className="text-gray-400 text-base leading-relaxed">
              A unique generative domain created by renowned digital artist
              Luna_Skye. This domain comes with exclusive access to the artist's
              future drops.
            </p>
          </div>

          {/* Bid Info */}
          <div className="mt-8">
            <div className="flex justify-between items-end mb-2">
              <div>
                <span className="text-gray-400 text-xs">Current Bid</span>
                <div className="text-2xl font-bold text-primary">2.5 ETH</div>
              </div>
              <div className="text-right">
                <span className="text-gray-400 text-xs">Time Left</span>
                <div className="text-xl font-bold text-red-500">12:28:01</div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-800 rounded-full h-2 mb-2">
              <div
                className="bg-primary h-2 rounded-full"
                style={{ width: "80%" }}
              ></div>
            </div>
            <p className="text-gray-400 text-sm mb-6">
              Reserve price 80% met (3.0 ETH)
            </p>

            {/* CTA Button */}
            <Button className="w-full font-bold text-lg py-6 rounded-lg">
              Place a Bid
            </Button>
          </div>
        </div>
      </Card>
    </>
  );
};

export default HottestAuction;
