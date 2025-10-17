import React from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export interface AuctionProps {
  name: string;
  price: number;
  domain: string;
  image: string;
  timeLeft: string;
  status: "active" | "inactive";
  listedBy: string;
}

const AuctionCard = ({
  name,
  price,
  domain,
  image,
  timeLeft,
  status,
  listedBy,
}: AuctionProps) => {
  return (
    <div>
      <Card className="p-3 w-[300px] gap-3 bg-transparent text-white border-white/40 relative">
        <div className="flex items-center justify-center h-[250px]">
          <Image
            src={image}
            alt={name}
            width={250}
            height={250}
            loading="lazy"
          />
        </div>
        <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <span className="font-bold">
              {name}.{domain}
            </span>
            <span className="text-[10px] text-gray-500">
              domain listed by {listedBy}
            </span>
          </div>
          <Badge
            variant={status === "active" ? "default" : "secondary"}
            className="capitalize"
          >
            {status}
          </Badge>
        </div>
        <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-500">Current Bid</span>
            <span className="text-sm text-primary font-semibold">
              {price} ETH
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-500">Time Left</span>
            <span className="text-sm text-primary font-semibold">
              {timeLeft}
            </span>
          </div>
        </div>
        <Button variant={"default"}>View Auction</Button>
      </Card>
    </div>
  );
};

export default AuctionCard;
