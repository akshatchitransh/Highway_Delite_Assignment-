"use client";
import React from "react";
import SearchBar from "./SearchBar";
import Image from "next/image";
import Link from "next/link";

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 flex h-18 w-full flex-row items-center justify-between px-2 bg-gray-100  md:px-[124px] py-4 shadow-md">
      <Link href="/">
        <Image
          src="/images/hdlogo_1.png"
          alt="Logo"
          width={100}
          height={55}
          className=" object-cover"
        />
      </Link>

      {/* Import the SearchBar component */}
      <SearchBar />
    </header>
  );
};

export default Header;