import React, { useRef } from "react";
import { motion, useScroll } from "framer-motion";
import { Link } from "react-router-dom";

const Details = ({
  position,
  company,
  companyLink,
  time,
  address,
  work1,
  work2,
  work3,
  work4,
  work5,
  work6,
  index = 0,
}) => {
  return (
    <motion.li
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ x: 8 }}
      className="my-6 first:mt-0 last:mb-0 w-full flex flex-col items-start justify-between"
    >
      <div className="rounded-xl p-6 border-2 border-black/5 bg-white/50 hover:border-black/15 hover:shadow-[6px_6px_0_0_rgba(0,0,0,0.08)] transition-all duration-300">
        <h3 className="capitalize font-bold text-2xl sm:font-semibold mb-4">
          {position}&nbsp;{" "}
          <Link
            to={companyLink}
            target="_blank"
            download={true}
            className="text-purple-600 capitalize sm:text-lg"
          >
            @{company}
          </Link>
        </h3>
        <span className="capitalize font-bold text-black/75 sm:text-sm ">
          {time} | {address}
        </span>

        <p className="w-full text-black font-medium sm:text-sm mt-4">{work1}</p>
        <br />
        <p className="w-full text-black font-medium sm:text-sm">{work2}</p>
        <br />
        <p className="w-full text-black font-medium sm:text-sm">{work3}</p>
        <br />
        <p className="w-full text-black font-medium sm:text-sm">{work4}</p>
        <br />
        <p className="w-full text-black font-medium sm:text-sm">{work5}</p>
        <br />
        <p className="w-full text-black font-medium sm:text-sm">{work6}</p>
      </div>
    </motion.li>
  );
};

const Experience = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center start"],
  });

  return (
    <div className="my-8 md:my-10">
      <div ref={ref} className="w-full max-w-3xl mx-auto relative flex flex-col gap-8">
        <motion.div
          style={{ scaleY: scrollYProgress }}
          className="absolute left-0 top-3 w-[2px] h-full bg-black origin-top sm:left-4"
        />

        <ul className="w-full flex flex-col items-start justify-between sm:ml-6 ml-5">
          <Details
            index={0}
            position="Full Stack Developer | Full Time"
            company="Nable Invent Solutions Pvt.Ltd"
            companyLink="/Experience_Letter.pdf"
            time=" 03/10/23 to present"
            address="Vyapar Vihar Main Road Top Floor, Karan Chamber Bilaspur, Chhattisgarh, 482002"
            work1="As a Full Stack Developer with 2.5 years of experience, I have successfully led 10+ impactful projects currently live, including a Business Management Website and an Employee Self-Service platform. My expertise spans both frontend and backend development, where I’ve crafted seamless REST API integrations and optimized user interfaces using techniques like code splitting and useMemo for enhanced performance."
            work2="I’ve implemented robust state management with Redux Persist and Redux Toolkit, ensuring data integrity and application stability.My work is a testament to my commitment to delivering innovative solutions that drive efficiency and user satisfaction"
            work3="Tech stacks: HTML, CSS, Tailwind, Javascript, ReactJs, Redux toolkit, NodeJs, ExpressJs, MongoDB, Django, postgres"
          />
        </ul>

        <ul className="w-full flex flex-col items-start justify-between sm:ml-6 ml-5">
          <Details
            index={1}
            position="Intern"
            company="Dave’s Brother Technology"
            companyLink="/Experience_Letter.pdf"
            time=" 23/01/23 to 27/04/23"
            address="3 floor, JIC, Udhyog Bhawan,
          beside Katanga TV Tower, Jabalpur,
          Madhya Pradesh 482002"
            work1="Working on their core application using frontend technologies involving the React and Redux toolkit"
            work2="Worked on a team responsible for developing a website dashboard feature that allowed users to create, update and delete items including designing and implementing a new user interface and developing the backend infrastructure to support the feature"
            work3="Tech stacks: ReactJs, NodeJs, ExpressJs, MongoDB"
          />
        </ul>
      </div>
    </div>
  );
};

export default Experience;
