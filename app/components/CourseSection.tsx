
import React from 'react';
import CourseCard from './CourseCard';
import {CourseCategory} from '@/types'

export const courseCategories: CourseCategory[] = [
  {
    id: '1',
    title: 'SEE Preparation',
    icon: '/icons/SEE.png',
    accentColor: '#045F5F',
    description: 'Smart preparation for Secondary Education Exam.'
  },
  {
    id: '2',
    title: 'Board Exams',  
    icon: '/icons/12th.svg',
    accentColor: '#5A4FCF',
    description: 'Comprehensive 12th board exam preparation.'
  },
  {
    id: '3',
    title: 'PSC Preparation',  
    icon: '/icons/eng.svg',
    accentColor: '#FF6B6B',
    description: 'Targeted practice for Public Service Commission exams.'
  },
  {
    id: '4',
    title: 'IOM',  
    icon: '/icons/eng.svg',
    accentColor: '#FF6B6B',
    description: 'Effective preparation for IOM entrance exams.'
  },
  {
    id: '5',
    title: 'IOE',  
    icon: '/icons/eng.svg',
    accentColor: '#FF6B6B',
    description: 'Complete guidance for IOE engineering exams.'
  },
  {
    id: '6',
    title: 'CUMAT',  
    icon: '/icons/eng.svg',
    accentColor: '#FF6B6B',
    description: 'Concise preparation for CUMAT entrance exams.'
  },
  // add more as needed
];

export default function CourseSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-custom pt-0 pb-20 lg:pt-0 lg:pb-32 px-6 lg:px-10">
      <div className="text-center mb-16 space-y-4">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
          Courses Available
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courseCategories.map((category) => (
          <CourseCard key={category.id} category={category} />
        ))}
      </div>
      
      {/* Visual background elements */}
      <div className="fixed top-0 left-0 -z-10 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-80 h-80 bg-blue-50 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-indigo-50 rounded-full blur-3xl opacity-50" />
      </div>
    </section>
  );
};
