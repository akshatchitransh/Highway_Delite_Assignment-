"use client";
import React, { useEffect, useState } from "react";
import { PlusIcon, MinusIcon, Loader2Icon } from "lucide-react";
import { IExperience } from "./MainPage";
import { useRouter } from "next/navigation";
import { apiClient } from "@/lib/apiClient";

interface Slot {
    slotId: string;
    startTime: string;
    capacity: number;
    bookedCount: number;
    available: number;
    soldOut: boolean;
}

interface BookingDate {
    date: string;
    slots: Slot[];
}

export default function ExperienceDetails({ id }: { id: string }) {
    const router = useRouter();
    const [selectedDate, setSelectedDate] = useState("");
    const [selectedSlotId, setSelectedSlotId] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [experience, setExperience] = useState<IExperience>();
    const [loading, setLoading] = useState(false);
    const [bookingDates, setBookingDates] = useState<BookingDate[]>([]);

    const price = experience ? experience.price : 0;
    const taxes = Math.floor(0.18 * price * quantity);
    const subtotal = price * quantity;
    const total = subtotal + taxes;

    useEffect(() => {
        const fetchExperiences = async () => {
            try {
                setLoading(true);
                const { data: response } = await apiClient.get(`/experiences/${id}`);
                setExperience(response.experience);
                setBookingDates(response.bookingDates);
            } catch (error) {
                console.error("Error fetching experiences:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchExperiences();
    }, [id]);


  const handleConfirm = () => {
    if (!selectedDate || !selectedSlotId) return;

    // You can also include query params if needed:
    const url = `/experiences/${id}/checkout?date=${selectedDate}&slot=${selectedSlotId}`;
    router.push(url);
  };

    const handleBooking = async () => {
        if (!experience) return;
        try {
            setLoading(true);
            const { data } = await apiClient.post("/bookings", {
                experienceId: experience._id,
                date: selectedDate,
                slotId: selectedSlotId,
                quantity,
            });
            console.log("Booking successful:", data);
        } catch (error) {
            setLoading(false);
            console.error("Error creating booking:", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen max-w-6xl mx-auto p-6 bg-white flex justify-center items-center">
                <Loader2Icon className="animate-spin" size={24} />
            </div>
        );
    }

    return (
        <div className="min-h-screen max-w-6xl mx-auto p-6 bg-white">
            <button
                onClick={() => window.history.back()}
                className="mb-4 text-gray-700 font-semibold focus:outline-none cursor-pointer"
            >
                &larr; Details
            </button>

            <div className="flex flex-col md:flex-row gap-6">
                {/* Left section */}
                <div className="md:flex-1">
                    <img
                        src={experience?.imageUrl}
                        alt={experience?.title}
                        className="rounded-lg w-full h-[350px] object-cover"
                    />

                    <h2 className="text-black text-xl font-semibold mt-4 mb-2">{experience?.title}</h2>
                    <p className="text-gray-600 mb-6">{experience?.description}</p>

                    <div className="mb-4">
                        <h3 className="font-semibold mb-2 text-black">Choose date</h3>
                        <div className="flex gap-2 flex-wrap">
                            {bookingDates.map((bookingDate) => (
                                <button
                                    key={bookingDate.date}
                                    onClick={() => {
                                        setSelectedDate(bookingDate.date);
                                        setSelectedSlotId(""); // Reset selected slot when date changes
                                    }}
                                    className={`px-3 py-1 rounded border ${selectedDate === bookingDate.date
                                            ? "bg-yellow-400 text-white"
                                            : "border-gray-300 text-gray-700"
                                        }`}
                                >
                                    {new Date(bookingDate.date).toDateString()}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="mb-6">
                        <h3 className="font-semibold mb-2 text-black">Choose time</h3>
                        <div className="flex gap-2 flex-wrap">
                            {bookingDates
                                .find((d) => d.date === selectedDate)
                                ?.slots.map((slot) => {
                                    const slotTime = new Date(slot.startTime).toLocaleTimeString([], {
                                        hour: "2-digit",
                                        minute: "2-digit",
                                        hour12: true,
                                    });
                                    return (
                                        <button
                                            key={slot.slotId}
                                            onClick={() => !slot.soldOut && setSelectedSlotId(slot.slotId)}
                                            disabled={slot.soldOut}
                                            className={`px-3 py-1 rounded border flex items-center gap-1 ${slot.soldOut
                                                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                                                    : selectedSlotId === slot.slotId
                                                        ? "bg-yellow-400 text-white"
                                                        : "border-gray-300 text-gray-700"
                                                }`}
                                        >
                                            <span>{slotTime}</span>
                                            {slot.available > 0 && (
                                                <span
                                                    className={`text-xs font-semibold ${slot.available <= 2 ? "text-red-600" : "text-gray-500"
                                                        }`}
                                                >
                                                    {slot.available} left
                                                </span>
                                            )}
                                            {slot.soldOut && (
                                                <span className="ml-1 text-xs font-semibold text-gray-400">
                                                    Sold out
                                                </span>
                                            )}
                                        </button>
                                    );
                                })}
                        </div>
                        <p className="text-xs text-gray-400 mt-1">All times are in IST (GMT +5:30)</p>
                    </div>

                    <div>
                        <h3 className="font-semibold mb-2 text-black">About</h3>
                        <p className="w-full p-3 bg-gray-200 rounded-xl text-gray-500">
                            {experience?.about}
                        </p>
                    </div>
                </div>

                {/* Right section */}
                <div className="md:w-1/3 h-fit bg-gray-200 rounded-lg p-5 flex flex-col gap-4 text-black">
                    <div className="flex justify-between text-gray-800">
                        <span>Starts at</span>
                        <span>₹{price}</span>
                    </div>

                    <div className="flex justify-between items-center text-gray-700">
                        <span>Quantity</span>
                        <div className="flex items-center gap-2">
                            <button
                                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                className="px-1 py-1 border rounded-full"
                            >
                                <MinusIcon size={16} />
                            </button>
                            <span className="font-semibold">{quantity}</span>
                            <button
                                onClick={() => setQuantity((q) => q + 1)}
                                className="px-1 py-1 border rounded-full"
                            >
                                <PlusIcon size={16} />
                            </button>
                        </div>
                    </div>

                    <div className="flex justify-between text-gray-700">
                        <span>Subtotal</span>
                        <span>₹{subtotal}</span>
                    </div>

                    <div className="flex justify-between text-gray-700">
                        <span>Taxes</span>
                        <span>₹{taxes}</span>
                    </div>

                    <hr />

                    <div className="flex justify-between font-bold text-lg">
                        <span>Total</span>
                        <span>₹{total}</span>
                    </div>

                    <button
                        onClick={handleConfirm}
                        className="disabled:cursor-not-allowed disabled:bg-gray-400 w-full bg-yellow-400 text-black font-semibold py-2 rounded hover:bg-yellow-500 transition"
                        disabled={!selectedDate || !selectedSlotId}
                    >
                        Confirm
                    </button>
                </div>
            </div>
        </div>
    );
}

