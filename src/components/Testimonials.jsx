"use client";
// import React, { useState, useEffect, useRef } from 'react';

// const testimonials = [
//   {
//     name: "Zeke Sikellanos",
//     company: "Replicate",
//     quote: "Gonna apply to YC and list Codesnip as my cofounder"
//   },
//   {
//     name: "Cory Etzkorn",
//     company: "Notion",
//     quote: "Codesnip's new auto-complete is insane. You no longer need to prompt it. It predicts what code you want based on what you're doing."
//   },
//   {
//     name: "Marc Köhlbrugge",
//     company: "WIP",
//     quote: "Markup and popped up this suggestion that matched my other items!"
//   },
//   {
//     name: "Wes Bos",
//     company: "Internet",
//     quote: "The most useful AI tool that I currently pay for is, hands down, is Codesnip. It's fast, autocompletes when and where you need it to."
//   },
//   {
//     name: "shaden",
//     company: "Vercel",
//     quote: "I went from never hearing about Codesnip to many IC engineers telling me it's their new favorite tool. Seemingly overnight."
//   },
//   {
//     name: "Morgan McGuire",
//     company: "Weights & Biases",
//     quote: "Codesnip is awesome! Someone finally put GPT into a code editor in a seamless way."
//   },
//   {
//     name: "Andrew McCaijo",
//     company: "Varda",
//     quote: "Codesnip is at least a 2x improvement over Copilot. It's amazing having an AI pair programmer."
//   },
//   {
//     name: "Ben Bernard",
//     company: "Instacart",
//     quote: "The Codesnip tab completion while coding is orientationally formatted if defiles reality ... shout!"
//   }
// ];

// const TestimonialCard = ({ name, company, quote, isHovered }) => {
//   return (
//     <div className={`bg-white p-6 rounded-xl shadow-md mb-6 transition-all duration-300 ${isHovered ? 'scale-105 shadow-lg' : ''}`}>
//       <p className="text-gray-600 italic mb-4">"{quote}"</p>
//       <div className="flex items-center">
//         <div className="bg-blue-500 text-white rounded-full w-10 h-10 flex items-center justify-center mr-3">
//           {name.charAt(0)}
//         </div>
//         <div>
//           <h4 className="font-semibold text-gray-800">{name}</h4>
//           <p className="text-sm text-gray-500">{company}</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// const Testimonials = () => {
//   const [leftHovered, setLeftHovered] = useState(false);
//   const [rightHovered, setRightHovered] = useState(false);
//   const leftColumnRef = useRef(null);
//   const rightColumnRef = useRef(null);

//   // Duplicate testimonials to create infinite scroll effect
//   const duplicatedTestimonials = [...testimonials, ...testimonials];

//   useEffect(() => {
//     const leftColumn = leftColumnRef.current;
//     const rightColumn = rightColumnRef.current;
//     let leftAnimationId, rightAnimationId;
//     let leftPosition = 0;
//     let rightPosition = 0;

//     const animate = () => {
//       if (!leftHovered && leftColumn) {
//         leftPosition -= 0.5;
//         if (leftPosition <= -leftColumn.scrollHeight / 2) {
//           leftPosition = 0;
//         }
//         leftColumn.style.transform = `translateY(${leftPosition}px)`;
//       }

//       if (!rightHovered && rightColumn) {
//         rightPosition += 0.5;
//         if (rightPosition >= rightColumn.scrollHeight / 2) {
//           rightPosition = 0;
//         }
//         rightColumn.style.transform = `translateY(${rightPosition}px)`;
//       }

//       leftAnimationId = requestAnimationFrame(animate);
//     };

//     leftAnimationId = requestAnimationFrame(animate);

//     return () => {
//       cancelAnimationFrame(leftAnimationId);
//       cancelAnimationFrame(rightAnimationId);
//     };
//   }, [leftHovered, rightHovered]);

//   return (
//     <section className="py-16 px-4 bg-gray-50 overflow-hidden">
//       <div className="max-w-7xl mx-auto">
//         <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">What People Say About Us</h2>
        
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-h-[800px] overflow-hidden">
//           {/* Left column - scrolls up */}
//           <div 
//             className="space-y-6"
//             onMouseEnter={() => setLeftHovered(true)}
//             onMouseLeave={() => setLeftHovered(false)}
//           >
//             <div ref={leftColumnRef} className="transition-transform duration-1000 ease-linear">
//               {duplicatedTestimonials.map((testimonial, index) => (
//                 <TestimonialCard 
//                   key={`left-${index}`}
//                   name={testimonial.name}
//                   company={testimonial.company}
//                   quote={testimonial.quote}
//                   isHovered={leftHovered}
//                 />
//               ))}
//             </div>
//           </div>
          
//           {/* Right column - scrolls down */}
//           <div 
//             className="space-y-6"
//             onMouseEnter={() => setRightHovered(true)}
//             onMouseLeave={() => setRightHovered(false)}
//           >
//             <div ref={rightColumnRef} className="transition-transform duration-1000 ease-linear">
//               {duplicatedTestimonials.map((testimonial, index) => (
//                 <TestimonialCard 
//                   key={`right-${index}`}
//                   name={testimonial.name}
//                   company={testimonial.company}
//                   quote={testimonial.quote}
//                   isHovered={rightHovered}
//                 />
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Testimonials;



import React, { useEffect, useState } from "react";
import { InfiniteMovingCards } from "../components/ui/infinite-moving-cards";

export default function Testimonials() {
  return (
    <>
    <div className="h-[60rem] rounded-md flex flex-col antialiased bg-white dark:bg-black dark:bg-grid-white/[0.05] items-center justify-center relative overflow-hidden">
        <h2 className="text-2xl font-extrabold text-white sm:text-5xl tracking-tighter">
          Loved by thousands of people
        </h2>
        <p className="mt-4 mb-8 text-lg">
          Here's what some of our users have to say about Codesnip.
        </p>
      <InfiniteMovingCards
        items={testimonials}
        direction="right"
        speed="slow"
      />
      <InfiniteMovingCards
        items={testimonials}
        direction="left"
        speed="slow"
      />
    </div>
    </>
  );
}

const testimonials = [
  {
    quote:
      "The most useful AI tool that I currently pay for is, hands down, is Codesnip It's fast, autocompletes when and where you need it to, handles brackets properly, sensible keyboard shortcuts, bring- your-own-model...everything is well put together.",
    name: "Johannes Schickling",
    title: "Prisma",
  },
  {
    quote:
      "Codesnip is the best product I've used in a while - it's an AI enabled editor. I just asked it to write a README for a project I've been working on - analyzed the code-base and worked first time.",
    name: "Alex MacCraw",
    title: "Reflect",
  },
  {
    quote: "Codesnip is hands down my biggest workflow improvement in years",
    name: "Sawyer Hood",
    title: "Figma",
  },
  {
    quote:
      "Codesnip is at least a 2x improvement over Copilot. It's amazing having an AI pair programmer, and is an incredible accelerator for me and my team.",
    name: "Ben Bernard",
    title: "Instacart",
  },
  {
    quote:
      "The Codesnip tab completion while coding is occasionally so magic it defies reality - about ~25% of the time it is anticipating exactly what I want to do. It is enough to make you believe that eventually you'll be able to code at the speed of thought.",
    name: "Kevin Winnery",
    title: "The Browser Company",
  },
  {
    quote:
      "Started using Codesnip yesterday & i'm blown away. it's how Copilot should feel. i'm completely off VSCode now.",
    name: "Sam Whitmore",
    title: "New Comp",
  },
  {
    quote:
      "I went from never hearing about Codesnip to many IC engineers telling me it's their new favorite tool. Seemingly overnight! Pretty wild product-market fit.",
    name: "Zeke Sikeliaon",
    title: "Internet",
  },
];
