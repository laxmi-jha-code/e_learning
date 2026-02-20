
import React from 'react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-custom pt-0 pb-20 lg:pt-0 lg:pb-32 px-6 lg:px-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
          
          {/* Left Column: Text Content */}
          <div className="lg:col-span-6 text-left z-10">
            <h1 className="text-3xl sm:text-6xl lg:text-5xl font-extrabold tracking-tight text-gray-900 mb-6 leading-tight">
              “Learn <span className="text-[#045F5F]">Together, </span>Grow <span className='text-[#045F5F]'>Together”</span> 
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 mb-10 max-w-lg leading-relaxed">
               PadhneAI – your 
               all-in-one learning platform for SEE, 12th board, 
               and entrance exam preparation. 
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-[#045F5F] text-white px-10 py-4 rounded-xl font-bold shadow-xl hover:bg-[#045F5F] transition-all transform hover:scale-105 active:scale-95">
                Get Started
              </button>
            </div>
            
            {/* Social Proof Placeholder */}
            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1,2,3,4].map((i) => (
                  <img key={i} src={`https://picsum.photos/seed/${i+10}/40/40`} className="w-10 h-10 rounded-full border-2 border-white" alt="User" />
                ))}
              </div>
              <p className="text-sm text-gray-500 font-medium">
                <span className="text-[#5a4fcf] font-bold">10M+</span> Happy Students
              </p>
            </div>
          </div>

          {/* Right Column: Visual Elements */}
          <div className="mt-16 lg:mt-0 lg:col-span-6 relative h-[400px] sm:h-[500px] flex items-center justify-center">
            {/* Background Decorative Circles */}
            <div className="absolute inset-0 flex items-center justify-center opacity-30">
               <div className="w-[300px] h-[300px] sm:w-[450px] sm:h-[450px] border-[1px] border-dashed border-[#5a4fcf] rounded-full animate-[spin_60s_linear_infinite]"></div>
               <div className="absolute w-[200px] h-[200px] sm:w-[350px] sm:h-[350px] border-[1px] border-dotted border-gray-400 rounded-full animate-[spin_45s_linear_infinite_reverse]"></div>
            </div>

            {/* Floating Circle  */}
            <div className="absolute right-4 sm:right-0 top-1/4 sm:top-10 z-10 transition-transform duration-500 hover:scale-105">
              <div className="relative">
                <div className="w-32 h-32 sm:w-48 sm:h-48 rounded-full border-4 border-white shadow-2xl overflow-hidden bg-white">
                  <img 
                    src='/padhneai.png'
                    alt="Student" 
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Speech Bubble  */}
                <div className="absolute -left-16 sm:-left-32 top-0 bg-white text-gray-800 border border-gray-100 p-3 rounded-2xl rounded-br-none shadow-xl text-xs sm:text-sm max-w-[160px] sm:max-w-[200px] animate-float [animation-delay:1s]">
                  Learn smarter, practice faster, and achieve your dreams!
                </div>
              </div>
            </div>

            {/* Small Dot Accents */}
            <div className="absolute top-9 right-10 w-50 h-50 bg-green-600 rounded-full animate-pulse"></div>
            <div className="absolute bottom-20 left-20 w-20 h-20 bg-[#5a4fcf] rounded-full animate-pulse [animation-delay:0.5s]"></div>
           
          </div>

        </div>
      </div>
    </section>
  );
};

