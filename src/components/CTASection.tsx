import { motion } from "framer-motion";

const CTASection = () => {
  return (
    <section className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#E60023] via-[#FF6F00] to-[#E60023] bg-[length:200%_100%] animate-[gradient_8s_ease_infinite]" />
      <style>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
      `}</style>

      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-[80px]" />
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-black rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight"
        >
          Prêt à rejoindre la communauté ?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white/80 text-lg sm:text-xl mb-10 max-w-2xl mx-auto"
        >
          Créez votre compte gratuitement et publiez votre première annonce en moins de 2 minutes.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            className="px-8 py-4 bg-white text-[#E60023] font-bold rounded-2xl text-lg shadow-2xl"
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
          >
            Créer mon compte
          </motion.button>
          <motion.button
            className="px-8 py-4 bg-black/20 backdrop-blur-sm text-white font-bold rounded-2xl text-lg border border-white/30"
            whileHover={{ scale: 1.05, backgroundColor: "rgba(0,0,0,0.3)" }}
            whileTap={{ scale: 0.95 }}
          >
            Découvrir la messagerie
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
