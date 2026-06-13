import { motion } from "framer-motion";

const nearbyPins = [
  { x: "20%", y: "30%", delay: 0 },
  { x: "45%", y: "55%", delay: 0.2 },
  { x: "70%", y: "25%", delay: 0.4 },
  { x: "35%", y: "70%", delay: 0.6 },
  { x: "80%", y: "65%", delay: 0.8 },
];

const GeoSection = () => {
  return (
    <section className="py-20 sm:py-28 bg-black text-white overflow-hidden relative">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#4CAF50] rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#E60023] rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#4CAF50]/20 text-[#4CAF50] text-sm font-semibold mb-4">
              Géolocalisation
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-6 leading-tight">
              Trouvez des trésors
              <span className="text-[#FF6F00]"> à proximité</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Notre moteur de recherche géolocalisé vous connecte aux annonces les plus proches. Filtrez par distance, prix et catégorie pour des résultats ultra pertinents.
            </p>

            <div className="space-y-4">
              {[
                { icon: "📍", text: "Recherche par rayon jusqu'à 50 km" },
                { icon: "🗺️", text: "Carte interactive en temps réel" },
                { icon: "🔔", text: "Alertes pour les nouvelles annonces près de vous" },
              ].map((item, i) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  <span className="text-2xl">{item.icon}</span>
                  <span className="text-white/90 font-medium">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-lg mx-auto rounded-3xl overflow-hidden border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80"
                alt="Carte géolocalisée"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />

              {nearbyPins.map((pin) => (
                <motion.div
                  key={`${pin.x}-${pin.y}`}
                  className="absolute"
                  style={{ left: pin.x, top: pin.y }}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: pin.delay + 0.3, type: "spring" }}
                >
                  <motion.div
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ repeat: Infinity, duration: 2, delay: pin.delay }}
                    className="relative"
                  >
                    <div className="w-4 h-4 bg-[#E60023] rounded-full border-2 border-white shadow-lg shadow-[#E60023]/50" />
                    <div className="absolute inset-0 w-4 h-4 bg-[#E60023] rounded-full animate-ping opacity-40" />
                  </motion.div>
                </motion.div>
              ))}

              <motion.div
                className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white/60">Annonces à proximité</p>
                    <p className="text-2xl font-black">247 résultats</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-white/60">Rayon</p>
                    <p className="text-lg font-bold text-[#FF6F00]">5 km</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default GeoSection;
