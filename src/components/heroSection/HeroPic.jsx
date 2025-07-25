import { FaRegCircle } from "react-icons/fa";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const HeroPic = () => {
  return (
    <motion.div
      variants={fadeIn("left", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0 }}
      className="h-full flex items-center justify-center"
    >
      <img
        src="../../public/images/ProPic.png"
        alt="Fatemeh Hamedani"
        className="max-h-[480px] w-60 h-60 rounded-full "
      />
      <div className="absolute -z-10 flex justify-center items-center animate-pulse">
        <FaRegCircle className="md:h-[90%] sm:h-[120%] min-h-[320px] w-auto text-cyan blur-md animate-spin-slow" />
      </div>
    </motion.div>
  );
};

export default HeroPic;
