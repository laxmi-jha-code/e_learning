import { CourseCategory } from '@/types';
import React from 'react';

interface ExamCardProps {
  category: CourseCategory;
}

export default function CourseCard({ category }: ExamCardProps) {
  return (
     <div
      className="relative bg-white border border-gray-600 rounded-2xl p-6 shadow-sm flex h-40 items-center justify-between
                 hover:scale-105 hover:shadow-lg transition-transform duration-300 cursor-pointer"
    >
      
      {/* Left: Text */}
      <div className="flex flex-col justify-center flex-1 pr-4">
        <h3 className="text-xl font-bold text-gray-900 mb-2">{category.title}</h3>
        <p className="text-gray-600 text-sm">{category.description}</p>
        <button className="mt-4 px-4 py-2 rounded-full bg-[#045F5F] text-white text-sm font-medium hover:bg-[#045F5F]/90 transition self-start">
          Explore
        </button>
      </div>

      {/* Right: Placeholder Circle for Image */}
      <div
        className="w-16 h-16 rounded-full border border-gray-300 flex items-center justify-center text-gray-400 font-bold text-lg"
        style={{ backgroundColor: '#f5f5f5' }}
      >
        {category.title
          .split(' ')
          .map((word) => word[0])
          .join('')}
      </div>
    </div>
  );
}
