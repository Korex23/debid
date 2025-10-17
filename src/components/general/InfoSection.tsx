import React from "react";
import Image from "next/image";
import { Button } from "../ui/button";

const InfoSection = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 justify-between items-center">
      <Image
        src={"/assets/info.png"}
        alt="mascot"
        loading="lazy"
        height={500}
        width={500}
      />
      <div className="text-white flex flex-col md:text-start text-center gap-5 items-center md:items-start text-lg sm:text-xl md:text-2xl">
        At Debid , it is not just about Auctions and bidding. With incentives
        like Bid-to-Earn, referrals, loyalty tiers, and seller boosts, every
        action is rewarded. Biddy says: “Your bids don&apos;t just win auctions,
        they build the future.”
      </div>
    </div>
  );
};

export default InfoSection;
