import Link from "next/link";


const BookingConfirmed = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center pt-[15vh]">
      {/* Green Check Icon */}
      <div className="flex items-center justify-center w-16 h-16 bg-green-500 rounded-full mb-6">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-8 h-8 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="3"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>

      {/* Text */}
      <h1 className="text-2xl font-semibold text-gray-800 mb-2">
        Booking Confirmed
      </h1>
      <p className="text-gray-600 mb-6">Ref ID: HUF56&SO</p>

      {/* Button */}
      <Link
        href="/"
        className="px-4 py-2 text-sm font-medium text-purple-700 border border-purple-400 rounded hover:bg-purple-100 transition"
        // onClick={() => (window.location.href = "/")}
      >
        Back to Home
      </Link>
    </div>
  );
};

export default BookingConfirmed;
