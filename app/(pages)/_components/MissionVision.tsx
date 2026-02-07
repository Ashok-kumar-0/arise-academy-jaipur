import React from "react";
import Image from "next/image";

export default function MissionVision() {
  return (
    <section className=" relative w-full overflow-hidden">

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url(/images/classroom1.jpg)" }}
      />
      <div className="absolute inset-0 bg-blue-950/50" />

      {/* Content */}
      <div className="relative  z-10 max-w-7xl mx-auto p-4 md:py-20 xl:px-40  space-y-10">

        {/* ===== Row 1 ===== */}
        <div className="flex flex-col md:flex-row items-center md:mx-10 z-0 ">

          {/* TEXT (desktop unchanged) */}
          <div
            className="order-2 md:order-1 bg-white max-w-xl p-4 md:p-8 md:pe-18 rounded-xl shadow-lg"
            data-aos="fade-right"
          >
            <h2 className="text-3xl font-bold mb-4 hover-text">Our Mission</h2>
            <p className="text-gray-700 leading-relaxed">
              To provide high-quality medical education and training to aspiring
              doctors, equipping them with the knowledge, skills, and ethical
              values necessary to excel in their medical careers.
            </p>
          </div>

          {/* IMAGE */}
          <Image
            src="/images/ANESTHESIA.jpg"
            alt="Our Mission"
            width={450}
            height={450}
            className="order-1 md:order-2 rounded-[100%] object-cover z-2 -ms-[5%] max-h-[350px] max-w-[350px]"
            data-aos="fade-left"
          />

        </div>

        {/* ===== Row 2 ===== */}
        <div className="flex flex-col md:flex-row items-center md:mx-10 z-0">

          {/* TEXT */}
          <div
            className="order-2  bg-white max-w-2xl p-2 md:p-0 md:-ms-30 md:ps-48 flex items-center rounded-xl shadow-lg"
            data-aos="fade-left"
          >
            <div className=" p-8">
              <h2 className="text-3xl font-bold mb-4 hover-text">Who We Are</h2>
              <p className="text-gray-700 leading-relaxed">
                We are a dedicated medical academy with experienced faculty and
                student-centric teaching methods, helping students achieve
                success in FMGE and beyond.
              </p>
            </div>
          </div>

          {/* IMAGE */}
          <Image
            src="/images/ANESTHESIA.jpg"
            alt="Who We Are"
            width={450}
            height={450}
            className="order-1 rounded-[50%] object-cover z-2 -me-[5%] max-h-[320px] max-w-[320px]"
            data-aos="fade-right"
          />

        </div>

        {/* ===== Row 3 ===== */}
        <div className="flex flex-col md:flex-row items-center md:mx-10 z-0 ">

          {/* TEXT */}
          <div
            className="order-2 md:order-1 bg-white max-w-xl  p-4 md:p-8 md:pe-18 rounded-xl shadow-lg"
            data-aos="fade-right"
          >
            <h2 className="text-3xl font-bold hover-text">Our Vision</h2>
            <p className="text-gray-700 leading-relaxed">
              The sole emotion of Arise Medical Academy is to facilitate the
              scholars assuming to get best results of FMGE / MCI Screening.
              Encouraging them to become excellent doctors and responsible
              citizens of this world.
            </p>
          </div>

          {/* IMAGE */}
          <Image
            src="/images/ANESTHESIA.jpg"
            alt="Our Vision"
            width={450}
            height={450}
            className="order-1 md:order-2 rounded-[50%] object-cover z-2 -ms-[5%] max-h-[350px] max-w-[350px]"
            data-aos="fade-left"
          />

        </div>

      </div>
    </section>
  );
}