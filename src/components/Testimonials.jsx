import TestimonialCard from "./TestimonialCard";
import { endorsers } from "../data/testimonials";

export default function Testimonials() {
  return (
    <div className="w-full max-w-5xl mx-auto">
      <h2 className="text-center text-5xl mb-8">Testimonials</h2>

      {/* Removed 'items-center' so children default to 'items-stretch' (full equal width) */}
      <div className="flex flex-col gap-10">
        {endorsers.map((endorser, index) => (
          <TestimonialCard
            key={endorser.name || index}
            endorserName={endorser.name}
            endorserProfilePic={endorser.profilePic}
            endorserPosition={endorser.position}
            review={endorser.review}
          />
        ))}
      </div>
    </div>
  );
}
