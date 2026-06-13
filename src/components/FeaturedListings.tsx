import { motion } from "framer-motion";
import { listings } from "../data/mockData";
import ListingCard from "./ListingCard";

const FeaturedListings = () => {
  return (
    <section id="annonces" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#E60023]/10 text-[#E60023] text-sm font-semibold mb-4">
              Annonces populaires
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black mb-3">
              Sélection du moment
            </h2>
            <p className="text-gray-500 text-lg max-w-xl">
              Les meilleures offres près de chez vous, vérifiées et notées par la communauté.
            </p>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="self-start sm:self-auto px-6 py-3 border-2 border-black text-black font-bold rounded-xl hover:bg-black hover:text-white transition-colors"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            Voir toutes les annonces
          </motion.button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((listing, i) => (
            <ListingCard key={listing.id} listing={listing} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedListings;
