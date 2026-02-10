"use client";
import Image from "next/image";

function DrKhaleel() {
  return (
    <section className="w-full bg-white text-black  px-auto mb-6">
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center px-10 gap-10">

        {/* Text Content */}
        <div className="md:w-[80%] text-center " data-aos="fade-bottom" data-aos-delay={200}>
          <p className="text-sm md:text-lg leading-relaxed md:mb-6">
            “To achieve its social mission, the institution recognizes its
            responsibility to contribute to the advancement of the medical field
            and to educate the next generation of physicians and medical
            professionals in response to global health concerns. The institution
            is ranked as one of the best coaching institutes for FMGE examination
            in India.”
          </p>

          <h2 className="text-2xl font-bold hover-text">Dr. Khaleel</h2>
          <p className="text-green-600 font-medium">
            Managing Director, AMA
          </p>
        </div>

        {/* Image */}
        <div className="md:w-1/2 flex justify-center" data-aos="fade-top" data-aos-delay={250}>
          <Image
            src="/images/DrKhaleel.png"
            alt="Dr. Khaleel"
            width={380}
            height={380}
            className="rounded-xl object-cover "
            priority
          />
        </div>

      </div>
    </section>
  );
}

export default DrKhaleel;
