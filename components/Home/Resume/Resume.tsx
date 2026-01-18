import React from 'react';
import ResumeCard from './ResumeCard';
import { FaCodepen, FaDatabase, FaReact } from 'react-icons/fa';
import { BiBadge } from 'react-icons/bi';
import { BsDatabase } from 'react-icons/bs';

const Resume = () => {
    return (
        <div className="pt-20 pb-16 ">
            <div className="w-[90%] sm:w-[70%] mx-auto grid grid-cols-1 xl:grid-cols-2 gap-10">
                {/* work part */}
                <div>
                    <h1 className="text-3xl sm:text-4xl font-bold text-white">
                        My Work 
                        <span className="text-cyan-200">Experiance</span>
                    </h1>
                    <div className="mt-10" data-aos= "zoom-in" data-aos-anchor-placement= "top-center">
                        <ResumeCard Icon={FaCodepen} role="Full-Stack Developer" />
                        <ResumeCard Icon={FaReact} role="Front-End Developer" />
                        <ResumeCard Icon={FaDatabase} role="Backend Developer" />
                    </div>
                </div>
                {/* education part */}
                <div>
                    <h1 className="text-3xl sm:text-4xl font-bold text-white">
                        My
                        <span className="text-cyan-200">Education</span>
                    </h1>
                    <div className="mt-10" data-aos= "zoom-out" data-aos-anchor-placement= "top-center" data-aos-delay="300">
                        <ResumeCard 
                            Icon={BiBadge} 
                            role="Design institute of Technology" 
                            date="Jan 2023 - Nov-2027"
                        />
                        <ResumeCard 
                            Icon={FaReact} 
                            role="Bachelor in Computer Science"
                            date="Jan 2023 - Nov-2027"
                        />
                        <ResumeCard 
                            Icon={BsDatabase} 
                            role="Certificate in Digital Marketing"
                            date="Jan 2023 - Nov-2027"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Resume;