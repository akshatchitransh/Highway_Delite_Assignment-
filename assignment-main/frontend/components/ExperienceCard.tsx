"use client";
import Link from "next/link";
import React from "react";

// This component is now reusable for ANY experience.
// We pass in the data it needs as props.

interface ExperienceCardProps {
  id: string;
  imageUrl: string;
  title: string;
  location: string;
  description: string;
  price: number;
}
const ExperienceCard = ({
  id,
  imageUrl,
  title,
  location,
  description,
  price,
}: ExperienceCardProps) => {
  return (
    <div className="flex flex-col overflow-hidden rounded-xl shadow-lg bg-gray-50">
      {/* 1. Image */}
      <div
        className="relative h-[170px] w-full overflow-hidden bg-cover bg-center"
        style={{ backgroundImage: `url(${imageUrl})` }}
      >
        {/* The image is now a dynamic prop */}
      </div>

      {/* 2. Card Content */}
      <div className="flex flex-col grow justify-between gap-5 p-4">
        <div className="flex flex-col gap-3">
          {/* Title and Location */}
          <div className="flex flex-row justify-between items-center">
            <span className="text-base font-medium text-gray-900">
              {title}
            </span>
            <span className="rounded bg-gray-300 px-2 py-1 text-[11px] font-medium text-gray-900">
              {location}
            </span>
          </div>

          {/* Description */}
          <span className="text-xs font-normal text-gray-600">
            {description}
          </span>
        </div>

        {/* 3. Price and Button */}
        <div className="flex flex-row justify-between items-center">
          {/* Price */}
          <div className="flex flex-row items-baseline gap-1.5">
            <span className="text-xs font-normal text-gray-900">From</span>
            <span className="text-xl font-medium text-gray-900">₹{price}</span>
          </div>

          {/* View Details Button */}
          <Link href={`/experiences/${id}`} className="rounded bg-yellow-400 px-2 py-1.5 text-sm font-medium text-gray-900 hover:bg-yellow-500 cursor-pointer">
            View Details
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ExperienceCard;