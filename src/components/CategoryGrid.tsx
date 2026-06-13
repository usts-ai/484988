import { motion } from "framer-motion";
import { categories } from "../data/mockData";

const CategoryGrid = () => {
  return (
    <section id="categories" className="py-20 sm:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#FFC0CB]/30 text-[#E60023] text-sm font-semibold mb-4">
            Catégories
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black mb-4">
            Trouvez ce que vous cherchez
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Des milliers d&apos;annonces classées par catégorie, mises à jour en temps réel.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -8 }}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer ${
                i === 0 || i === 5 ? "md:col-span-1" : ""
              } ${i === 0 ? "md:row-span-1" : ""}`}
            >
              <div className="aspect-[4/3] sm:aspect-[3/2] relative">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 opacity-60 group-hover:opacity-70 transition-opacity"
                  style={{
                    background: `linear-gradient(to top, ${cat.color}CC, transparent 60%)`,
                  }}
                />
                <div className="absolute inset-0 p-4 sm:p-6 flex flex-col justify-end">
                  <h3 className="text-white text-lg sm:text-xl font-bold mb-1">
                    {cat.name}
                  </h3>
                  <p className="text-white/80 text-sm">
                    {cat.count.toLocaleString("fr-FR")} annonces
                  </p>
                </div>
                <motion.div
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  whileHover={{ scale: 1.1 }}
                >
                  <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryGrid;
