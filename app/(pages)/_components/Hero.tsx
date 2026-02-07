
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import Counter from './Counter';

const Hero = () => {
    return (
        <>
            <div className="relative bg-blue-50 overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <path d="M0 100 C 20 0 50 0 100 100 Z" fill="#2d6a4f" />
                    </svg>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-18  relative z-10 flex flex-col items-center text-center text-blue-800">
                    <h2 className="inline-block py-1 px-3 rounded-full bg-[var(--accent-light)] text-[var(--primary-green)] md:text-5xl font-semibold md:mb-6 tracking-wide uppercase" data-aos="fade-up">
                        Welcome to Arise
                    </h2>
                    <h1 className="text-4xl md:text-6xl font-bold text-green-600 md:mb-6 hover-text" data-aos="fade-up" data-aos-delay="100">
                        Best Medical Academy
                    </h1>
                    <p className="text-sm  md:text-2xl text-blue-900  max-w-3xl">
                        Achieve Your Medical Dreams with
                    </p>
                    <p className='text-2xl  text-green-700 font-semibold mb-4 md:mb-8 hover-text'>
                        ARISE Medical Academy
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto" >

                        <Link href="/courses" className="bg-white text-green-600 px-6 py-2 md:py-3 rounded-md text-lg font-medium hover:bg-gray-100 transition duration-300 flex items-center justify-center gap-2" data-aos="fade-left" data-aos-delay="300">
                            View Courses
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                        <Link href="/register" className="bg-green-600 text-white px-6 py-2 md:py-3 rounded-md text-lg font-medium hover:bg-green-700 transition duration-300 flex items-center justify-center gap-2" data-aos="fade-right" data-aos-delay="300">
                            Register Now
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>

                    <p className=' md:text-2xl mt-5  font-semibold'>
                        Start Your <span className='text-green-600 hover-text'>FMGE Journey Today!</span>
                    </p>


                </div>
            </div>
            <div className=" relative bg-[#e8f5e9] min-h-[600px] ">
                <Image
                    src="/images/staff.png"
                    alt="Hero Image"
                    width={1920}
                    height={1080}
                    className="w-full h-auto object-cover  min-h-[600px]"
                />

                <div
                    className="absolute inset-0 flex flex-col justify-end items-center
                             bg-gradient-to-b from-transparent to-[#120f2dab]
                              transition-all duration-500
                             "
                >
                    {/* Counter section */}
                    <div className=" mx-auto px-4 mt-5 p-2 mb-15">
                        <div className="grid grid-cols-2 gap-7 text-center sm:grid-cols-4">
                            <div className='bg-white/40  backdrop-blur-sm rounded-lg p-4 '>
                                <h2 className=" text-2xl md:text-4xl  font-bold text-blue-800">
                                    <Counter end={40000} />+
                                </h2>
                                <p className="mt-2 text-sm text-amber-50 font-semibold">
                                    Trained Medicos
                                </p>
                            </div>

                            <div className='bg-white/30  backdrop-blur-sm rounded-lg p-4 '>
                                <h2 className=" text-2xl md:text-4xl  font-bold text-blue-800">
                                    <Counter end={15} />+
                                </h2>
                                <p className="mt-2 text-sm text-amber-50 font-semibold">
                                    Years Experience
                                </p>
                            </div>

                            <div className='bg-white/30  backdrop-blur-sm rounded-lg p-4 '>
                                <h2 className=" text-2xl md:text-4xl  font-bold text-blue-800">
                                    <Counter end={50} />+
                                </h2>
                                <p className="mt-2 text-sm text-amber-50 font-semibold">
                                    Building Generational wealth for <br /> physicians since 1956
                                </p>
                            </div>


                            <div className='bg-white/30  backdrop-blur-sm rounded-lg p-4 '>
                                <h2 className=" text-2xl md:text-4xl  font-bold text-blue-800">
                                    <Counter end={7} />
                                </h2>
                                <p className="mt-2 text-sm text-amber-50 font-semibold">
                                    Courses
                                </p>
                            </div>
                        </div>
                    </div>
                </div>


            </div>
        </>
    );
};

export default Hero;
