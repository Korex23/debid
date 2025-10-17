"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { Button } from "../ui/button";

export default function DebidNavbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="top-0 left-0 right-0 bg-black py-4 px-6 z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2">
              <Image
                src={"/assets/logo.png"}
                alt="logo"
                width={120}
                height={32}
              />
            </div>
          </div>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-8 text-primary font-medium text-lg">
            <li className="hover:text-yellow-300 cursor-pointer transition-colors">
              Home
            </li>
            <li className="hover:text-yellow-300 cursor-pointer transition-colors">
              Auctions
            </li>
            <li className="hover:text-yellow-300 cursor-pointer transition-colors">
              Categories
            </li>
            <li className="hover:text-yellow-300 cursor-pointer transition-colors">
              How it works
            </li>
          </ul>

          {/* Connect Wallet Button - Desktop */}
          <Button
            variant={"default"}
            className="hidden md:block font-semibold px-6 py-2 rounded-lg"
          >
            Connect Wallet
          </Button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-primary z-50"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-95 z-40 md:hidden pt-20">
          <div className="px-6">
            <ul className="flex flex-col gap-6 text-primary font-medium text-xl">
              <li className="hover:text-yellow-300 cursor-pointer transition-colors py-3 border-b border-primary/20">
                Home
              </li>
              <li className="hover:text-yellow-300 cursor-pointer transition-colors py-3 border-b border-primary/20">
                Auctions
              </li>
              <li className="hover:text-yellow-300 cursor-pointer transition-colors py-3 border-b border-primary/20">
                Categories
              </li>
              <li className="hover:text-yellow-300 cursor-pointer transition-colors py-3 border-b border-primary/20">
                How it works
              </li>
              <li className="mt-4">
                <Button
                  value={"default"}
                  className="w-full font-semibold px-6 py-3 rounded-lg"
                >
                  Connect Wallet
                </Button>
              </li>
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
