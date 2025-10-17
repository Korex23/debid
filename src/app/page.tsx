import AuctionCard from "@/components/general/Cards/AuctionCard";
import DebidFooter from "@/components/general/Footer";
import HeroSection from "@/components/general/HeroSection";
import HottestAuction from "@/components/general/HottestAuction";
import InfoSection from "@/components/general/InfoSection";
import LiveAuctionSection from "@/components/general/LiveAuctionSection";
import TrendingAuctionSection from "@/components/general/TrendingAuctionSection";
import Image from "next/image";

export default function Home() {
  return (
    <div className="space-y-5 no-scroll">
      <HeroSection />
      <HottestAuction />
      <LiveAuctionSection />
      <TrendingAuctionSection />
      <InfoSection />
    </div>
  );
}
