import Image from "next/image";

type Feature = {
  title: string;
  description: string;
  image: string;
  actionText: string;
};

const features: Feature[] = [
  {
    title: "Level-Based Quizzes",
    description:
      "Adaptive quizzes designed for SEE, +2, and entrance exam students to test concepts level by level.",
    image: "/images/quizzes.jpg",
    actionText: "Start Now",
  },
  {
    title: "Virtual Labs",
    description:
      "Interactive virtual labs for physics, chemistry, and computer science to learn by doing.",
    image: "/images/labs.jpg",
    actionText: "Explore Labs",
  },
  {
    title: "Peer-to-Peer Interaction",
    description:
      "Discuss doubts, share ideas, and collaborate with fellow students in a focused learning environment.",
    image: "/images/interaction.jpg",
    actionText: "Join Community",
  },
  {
    title: "Real-Time Projects",
    description:
      "Work on practical, real-world projects that build problem-solving and job-ready skills.",
    image: "/images/project.jpg",
    actionText: "View Projects",
  },
  {
    title: "Live Classes",
    description:
      "Attend live, instructor-led classes with real-time doubt solving, polls, and interactive sessions.",
    image: "/images/classes.jpg",
    actionText: "Join Live Class",
  },
];

export default function ServicesSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4">
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            What PadhneAI Offers
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            Learn smarter with interactive tools, practice systems, and
            real-world learning experiences.
          </p>
        </div>

        {/* Features */}
        <div className="space-y-20">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`flex flex-col md:flex-row items-center gap-12 ${
                index % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Text */}
              <div className="md:w-1/2">
                <h3 className="text-2xl font-semibold text-gray-900">
                  {feature.title}
                </h3>
                <p className="mt-4 text-gray-600">
                  {feature.description}
                </p>
                <button className="mt-6 rounded-lg bg-[#045F5F] px-6 py-3 text-white text-sm font-medium hover:bg-gray-800 transition">
                  {feature.actionText}
                </button>
              </div>

              {/* Image */}
              <div className="md:w-1/2 w-full">
                <div className="relative w-full h-72 md:h-80 rounded-xl overflow-hidden shadow-sm">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}