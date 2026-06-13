import { motion } from "framer-motion";
import { stats } from "../data/mockData";

const StatsBar = () => {
  return (
    <section className="relative py-12 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center group"
            >
              <motion.div
                className="text-3xl sm:text-4xl lg:text-5xl font-black text-black mb-1"
                whileInView={{ scale: [0.5, 1.1, 1] }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 + 0.2 }}
              >
                {stat.value}
                <span className="text-[#E60023]">{stat.suffix}</span>
              </motion.div>
              <p className="text-gray-500 text-sm sm:text-base font-medium group-hover:text-[#E60023] transition-colors">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsBar;
