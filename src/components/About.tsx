import { motion } from "framer-motion";
import { appCopy } from "@/content/appCopy";
import {
  aboutStats,
  certifications,
  education,
  languages,
} from "@/content/siteData";
import { downloadResume } from "@/lib/downloadResume";

const About = () => {
  const copy = appCopy.about;

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {copy.title}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            {copy.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            className="order-2 lg:order-1"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              {copy.journeyTitle}
            </h3>
            <div className="space-y-4 text-gray-600">
              {copy.journey.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 space-y-4">
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  {copy.educationTitle}
                </h4>
                {education.map((entry) => (
                  <div key={entry.institution} className="mb-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                      <p className="text-gray-600">{entry.degree}</p>
                      <p className="text-gray-500 text-sm">{entry.period}</p>
                    </div>
                    <p className="text-gray-500 text-sm">
                      {entry.institution}
                    </p>
                    {"detail" in entry && entry.detail && (
                      <p className="text-gray-500 text-sm">{entry.detail}</p>
                    )}
                    {"skills" in entry && entry.skills && (
                      <p className="text-gray-500 text-sm">
                        Skills: {entry.skills}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  {copy.certificationsTitle}
                </h4>
                <ul className="text-gray-600 text-sm space-y-1">
                  {certifications.map((certification) => (
                    <li key={certification}>• {certification}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  {copy.languagesTitle}
                </h4>
                <p className="text-gray-600">{languages}</p>
              </div>
            </div>

            <div className="mt-8">
              <motion.button
                className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={downloadResume}
              >
                {copy.resumeCta}
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <picture>
                <source srcSet="/rahul.webp" type="image/webp" />
                <img
                  src="/rahul.jpg"
                  alt={copy.avatarAlt}
                  width={800}
                  height={800}
                  loading="lazy"
                  decoding="async"
                  className="rounded-2xl shadow-2xl w-full max-w-md mx-auto transition-transform duration-300 hover:scale-[1.02]"
                />
              </picture>
              <div className="absolute inset-0 bg-blue-600 opacity-10 rounded-2xl pointer-events-none"></div>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          {aboutStats.map((stat, index) => (
            <motion.div
              key={stat.title}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
            >
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">
                  {stat.number}
                </span>
              </div>
              <h4 className="text-xl font-bold text-gray-900 mb-2">
                {stat.title}
              </h4>
              <p className="text-gray-600 text-sm">{stat.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
