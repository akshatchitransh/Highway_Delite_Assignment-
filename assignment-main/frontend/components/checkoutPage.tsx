"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeftIcon } from "lucide-react";
import { apiClient } from "@/lib/apiClient";

export default function CheckoutPage() {
  const { experienceId } = useParams<{ experienceId: string }>();
  const router = useRouter();

  const [experience, setExperience] = useState<any>(null);

  useEffect(() => {
    if (!experienceId) return;
    const fetchExperience = async () => {
      try {
        const {data} = await apiClient.get(`/experiences/${experienceId}`);
        setExperience(data.experience);
        console.log("Fetched experience:", data);
      } catch (err) {
        console.error("Error fetching experience:", err);
      }
    };
    fetchExperience();
  }, [experienceId]);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    promoCode: "",
    agree: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleConfirm = () => {
    if (!formData.agree) {
      alert("Please agree to the terms and safety policy.");
      return;
    }
    alert(`Booking confirmed for ${experience?.title || "Experience"}!`);
    router.push("/booking-confirm"); // go back or to a success page
  };

  if (!experience) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading experience...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-4">
      <div className="w-full max-w-6xl px-4 mb-4">
        <button
          onClick={() => router.back()}
          className="flex items-center text-gray-600 hover:text-black mb-4"
        >
          <ArrowLeftIcon className="mr-1" /> Checkout
        </button>
      </div>

      <div className="w-full h-auto max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
        {/* Left Section */}
        <div className="md:col-span-2 bg-white shadow-sm rounded-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Full name</label>
              <input
                type="text"
                name="fullName"
                placeholder="Your name"
                value={formData.fullName}
                onChange={handleChange}
                className="mt-1 placeholder:text-gray-400 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-yellow-400"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Your email"
                value={formData.email}
                onChange={handleChange}
                className="mt-1 w-full border placeholder:text-gray-400 border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-yellow-400"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 mb-4">
            <input
              type="text"
              name="promoCode"
              placeholder="Promo code"
              value={formData.promoCode}
              onChange={handleChange}
              className="flex-1 border border-gray-300 placeholder:text-gray-400 rounded-md p-2 focus:ring-2 focus:ring-yellow-400"
            />
            <button className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800">
              Apply
            </button>
          </div>

          <div className="flex items-center gap-2 mt-4">
            <input
              type="checkbox"
              name="agree"
              checked={formData.agree}
              onChange={handleChange}
              className="w-4 h-4 text-yellow-500 focus:ring-yellow-400 border-gray-300 rounded"
            />
            <label className="text-sm text-gray-600">
              I agree to the terms and safety policy
            </label>
          </div>
        </div>

        {/* Right Summary Section */}
        <div className="bg-gray-200 text-black rounded-lg p-6 shadow-sm">
          <h2 className="text-lg font-semibold mb-4">Experience</h2>
          <div className="space-y-2 text-gray-700">
            <div className="flex justify-between">
              <span>Experience</span>
              <span className="font-medium">{experience?.title}</span>
            </div>
            <div className="flex justify-between">
              <span>Date</span>
              <span>2025-10-22</span>
            </div>
            <div className="flex justify-between">
              <span>Time</span>
              <span>09:00 am</span>
            </div>
            <div className="flex justify-between">
              <span>Qty</span>
              <span>1</span>
            </div>
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{experience?.price || 999}</span>
            </div>
            <div className="flex justify-between">
              <span>Taxes</span>
              <span>₹59</span>
            </div>
          </div>

          <hr className="my-4" />

          <div className="flex justify-between text-lg font-semibold">
            <span>Total</span>
            <span>₹{(experience?.price || 999) + 59}</span>
          </div>

          <button
            onClick={handleConfirm}
            className="cursor-pointer mt-6 w-full bg-yellow-400 hover:bg-yellow-500 text-black font-medium py-3 rounded-md"
          >
            Pay and Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
