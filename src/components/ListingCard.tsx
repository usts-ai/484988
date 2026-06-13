import { motion } from "framer-motion";
import { Listing } from "../data/mockData";

interface ListingCardProps {
  listing: Listing;
  index: number;
}

const ListingCard = ({ listing, index }: ListingCardProps) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-black/10 transition-shadow duration-500 border border-gray-100"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={listing.image}
          alt={listing.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {listing.featured && (
          <span className="absolute top-3 left-3 px-3 py-1 bg-[#FF6F00] text-white text-xs font-bold rounded-full">
            Coup de cœur
          </span>
        )}
        <motion.button
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          aria-label="Favori"
        >
          <svg className="w-5 h-5 text-[#E60023]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </motion.button>
        <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-black/60 backdrop-blur-sm rounded-lg text-white text-xs font-medium flex items-center gap-1">
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          </svg>
          {listing.distance}
        </div>
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold text-[#E60023] uppercase tracking-wide">
            {listing.category}
          </span>
          <div className="flex items-center gap-1">
            <svg className="w-4 h-4 text-[#FF6F00]" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            <span className="text-sm font-bold text-black">{listing.rating}</span>
            <span className="text-xs text-gray-400">({listing.reviews})</span>
          </div>
        </div>

        <h3 className="font-bold text-black text-base sm:text-lg mb-2 line-clamp-2 group-hover:text-[#E60023] transition-colors">
          {listing.title}
        </h3>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-xl sm:text-2xl font-black text-black">
              {listing.price >= 10000
                ? `${listing.price.toLocaleString("fr-FR")} €`
                : `${listing.price} €`}
            </p>
            <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              </svg>
              {listing.location}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {listing.verified && (
              <span className="w-6 h-6 rounded-full bg-[#4CAF50]/10 flex items-center justify-center" title="Vendeur vérifié">
                <svg className="w-3.5 h-3.5 text-[#4CAF50]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </span>
            )}
            <span className="text-xs text-gray-500 hidden sm:block">{listing.seller}</span>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export default ListingCard;
