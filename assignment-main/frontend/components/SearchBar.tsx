// "use client";
// import { experienceItemState } from "@/store/search";
// import { useSetAtom } from "jotai";
// import React, { useCallback, useState } from "react";

// const SearchBar = () => {

//     const [searchValue, setSearchValue] = useState<string>("");
//     const setExperiencesData = useSetAtom(experienceItemState);
//     const handleSearch = useCallback(() => {
//         setExperiencesData(prevExperiences => 
//             prevExperiences.filter(experience => 
//                 experience.title.toLowerCase().includes(searchValue.trim().toLowerCase()) ||
//                 experience.location.toLowerCase().includes(searchValue.trim().toLowerCase())
//             )
//         );
//     }, [searchValue]);

   
//     return (
//         // Use a form for accessibility
//         <div className="relative flex flex-row items-center gap-2 md:gap-4" >
//             <div className="relative">
//                 {/* A real input is much better than a styled span */}
//                 <input
//                     type="text"
//                     onChange={(e) => setSearchValue(e.target.value)}
//                     onKeyDown={(e) => e.key === "Enter" && handleSearch()}
//                     placeholder="Search experiences"
//                     className="h-[42px] lg:w-[308px] rounded bg-gray-200 px-4 py-3 text-sm text-gray-700 placeholder-gray-500"
//                 />
//                 {/* You could add a search icon here */}
//             </div>
//             <button
//                 type="submit"
//                 onClick={handleSearch}
               
//                 className="flex h-[42px] flex-row items-center justify-center rounded-lg bg-yellow-400 px-5 py-3 text-sm font-medium text-gray-900 hover:bg-yellow-500"
//             >
//                 Search
//             </button>
//         </div>
//     );
// };

// export default SearchBar;


"use client";
import { experienceItemState } from "@/store/search";
import { useAtomValue, useSetAtom } from "jotai";
import React, { useMemo, useState, useEffect } from "react";
import debounce from "lodash.debounce";

const SearchBar = () => {
  const [searchValue, setSearchValue] = useState<string>("");
  const allExperiences = useAtomValue(experienceItemState); // original data
  const setExperiencesData = useSetAtom(experienceItemState);

  // ✅ Debounced search logic
  const debouncedSearch = useMemo(
    () =>
      debounce((query: string) => {
        const trimmed = query.trim().toLowerCase();

        // if input is empty -> show all experiences
        if (!trimmed) {
          setExperiencesData(allExperiences);
          return;
        }

        // otherwise, filter by title or location
        const filtered = allExperiences.filter(
          (experience) =>
            experience.title.toLowerCase().includes(trimmed) ||
            experience.location.toLowerCase().includes(trimmed)
        );
        setExperiencesData(filtered);
      }, 500), // 500ms delay after user stops typing
    [allExperiences, setExperiencesData]
  );

  // ✅ Run debounced search every time the user types
  useEffect(() => {
    debouncedSearch(searchValue);
    return () => debouncedSearch.cancel(); // cleanup on unmount or value change
  }, [searchValue, debouncedSearch]);

  return (
    <div className="relative flex flex-row items-center gap-2 md:gap-4">
      <div className="relative">
        <input
          type="text"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder="Search experiences"
          className="h-[42px] lg:w-[308px] rounded bg-gray-200 px-4 py-3 text-sm text-gray-700 placeholder-gray-500"
        />
      </div>
      <button
        type="button"
        onClick={() => debouncedSearch.flush()} // instantly run search
        className="flex h-[42px] flex-row items-center justify-center rounded-lg bg-yellow-400 px-5 py-3 text-sm font-medium text-gray-900 hover:bg-yellow-500"
      >
        Search
      </button>
    </div>
  );
};

export default SearchBar;
