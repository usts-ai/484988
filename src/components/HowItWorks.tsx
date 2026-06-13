import { motion } from "framer-motion";
import { howItWorks } from "../data/mockData";

const HowItWorks = () => {
  return (
    <section className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-black/5 text-black text-sm font-semibold mb-4">
            Comment ça marche
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black mb-4">
            Simple, rapide, sécurisé
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Quatre étapes pour acheter ou vendre sur la marketplace de confiance.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-[#E60023] via-[#FF6F00] to-[#4CAF50]" />

          {howItWorks.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="relative text-center group"
            >
              <motion.div
                className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-white shadow-lg flex items-center justify-center text-2xl font-black border-2 border-gray-100 group-hover:border-[#E60023] transition-colors relative z-10"
                whileHover={{ scale: 1.1, rotate: 5 }}
              >
                <span className="bg-gradient-to-br from-[#E60023] to-[#FF6F00] bg-clip-text text-transparent">
                  {step.step}
                </span>
              </motion.div>
              <h3 className="font-bold text-black text-lg mb-2">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed px-2">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
