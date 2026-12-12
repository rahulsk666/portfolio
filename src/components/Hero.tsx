import { motion, type Variants } from "framer-motion";
import { appCopy } from "@/content/appCopy";

const container: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const Hero = () => {
  const { profile, hero } = appCopy;

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 pt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          className="max-w-3xl mx-auto"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            variants={item}
            className="text-4xl md:text-6xl font-bold text-gray-900 mb-6"
          >
            {hero.greeting}{" "}
            <span className="text-blue-600">{profile.name}</span>
          </motion.h1>
          <motion.p
            variants={item}
            className="text-xl md:text-2xl text-gray-700 mb-3 font-medium"
          >
            {profile.role}
          </motion.p>
          <motion.p
            variants={item}
            className="text-sm md:text-base text-blue-700 mb-8"
          >
            {profile.headline}
          </motion.p>
          <motion.p
            variants={item}
            className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto"
          >
            {hero.summary}
          </motion.p>
          <motion.div
            variants={item}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.a
              href={hero.primaryCta.href}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {hero.primaryCta.label}
            </motion.a>
            <motion.a
              href={hero.secondaryCta.href}
              className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg font-medium hover:bg-blue-600 hover:text-white transition-all"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {hero.secondaryCta.label}
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
