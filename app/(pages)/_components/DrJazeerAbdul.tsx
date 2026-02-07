"use client";
import Image from "next/image";

function DrJazeerAbdul() {
    return (
       <section className="w-full  text-blue py-16 px-4">
         <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-10">

           {/* Image */}
           <div className="md:w-1/2 flex justify-center">
             <Image
               src="/images/DrJazeer.jpg"
               alt="Dr. Khaleel"
               width={200}
               height={200}
               className="rounded-full object-cover shadow-lg border-[5px] border-amber-50"
               priority
             />
           </div>

             {/* Text Content */}
           <div className=" text-center md:text-left">
             <p className="text-sm md:text-lg leading-relaxed md:mb-6">
               &quot; We do not only present you with factual information but equip you with the skills and knowledge to implement the information on your future endeavor as well. &quot;
             </p>
   
             <h2 className="md:text-2xl text-green-600 font-bold hover-text">Dr. Jazeer Abdul Khader</h2>
             <p className="md:font-medium">
               Managing Director of AMA Kerala
             </p>
           </div>
   
         </div>
       </section>
     );
}

export default DrJazeerAbdul
