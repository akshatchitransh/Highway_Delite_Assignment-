"use client";
import React, { useEffect } from "react";
import ExperienceCard from "./ExperienceCard";
import { useAtom } from "jotai";
import { experienceItemState } from "@/store/search";
import { apiClient } from "@/lib/apiClient";


export interface  IExperience {
  _id: string;
  title: string;
  description: string;
  location: string;
  price: number;
  imageUrl: string;
  about: string;
}

const MainPage = () => {
  
  // const [experiences, setExperiences] = React.useState<IExperience[]>([]);
  const [loading, setLoading] = React.useState(false);
  const [experiencesData, setExperiencesData] = useAtom(experienceItemState);

  console.log("Experiences Data from Jotai Store:", experiencesData);

  useEffect(() => {
    const fetchExperiences = async () => {
      try {
        setLoading(true);
        const {data: response} = await apiClient.get("/experiences");
        console.log("Fetched Experiences:", response);
        setExperiencesData(response.experiences);
      } catch (error) {
        setLoading(false);
        console.error("Error fetching experiences:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchExperiences();
  }, []);

  return (
    // Main page container
    <div className="min-h-screen w-full overflow-hidden bg-gray-100">

      {/* Main content area */}
      {loading ? <div>Loading...</div> : <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {experiencesData.map((experience) => (
            <ExperienceCard
              key={experience._id}
              id={experience._id}
              imageUrl={experience.imageUrl}
              title={experience.title}
              location={experience.location}
              description={experience.description}
              price={experience.price}
            />
          ))}
        </div>
      </main>}
    </div>
  );
};

export default MainPage;