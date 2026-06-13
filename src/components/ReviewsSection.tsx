import { motion } from "framer-motion";
import { reviews } from "../data/mockData";

const ReviewsSection = () => {
  return (
    <section id="avis" className="py-20 sm:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#FF6F00]/10 text-[#FF6F00] text-sm font-semibold mb-4">
            Avis vérifiés
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black mb-4">
            Ils nous font confiance
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Des milliers d&apos;utilisateurs satisfaits grâce à notre système de notation transparent.
          </p>

          <motion.div
            className="flex items-center justify-center gap-2 mt-6"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", delay: 0.3 }}
          >
            {[1, 2, 3, 4, 5].map((star) => (
              <svg key={star} className="w-7 h-7 text-[#FF6F00]" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
            <span className="ml-2 text-2xl font-black text-black">4.9</span>
            <span className="text-gray-400">/ 12 847 avis</span>
          </motion.div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className="relative p-6 sm:p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-xl transition-shadow duration-500"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: review.rating }).map((_, j) => (
                  <svg key={j} className="w-4 h-4 text-[#FF6F00]" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-gray-600 leading-relaxed mb-6 text-sm sm:text-base">
                &ldquo;{review.text}&rdquo;
              </p>

              <div className="flex items-center gap-3">
                <img
                  src={review.avatar}
                  alt={review.author}
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-[#FFC0CB]"
                />
                <div>
                  <p className="font-bold text-black text-sm">{review.author}</p>
                  <p className="text-xs text-gray-400">
                    {review.listing} · {review.date}
                  </p>
                </div>
              </div>

              <div className="absolute top-6 right-6 text-5xl text-[#FFC0CB]/40 font-serif leading-none select-none">
                &rdquo;
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
