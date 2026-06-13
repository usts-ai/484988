import { motion } from "framer-motion";

const paymentMethods = [
  { name: "Stripe", color: "#635BFF" },
  { name: "PayPal", color: "#003087" },
  { name: "Visa", color: "#1A1F71" },
  { name: "Mastercard", color: "#EB001B" },
];

const PaymentSection = () => {
  return (
    <section id="paiement" className="py-20 sm:py-28 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#4CAF50]/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#4CAF50]/10 text-[#4CAF50] text-sm font-semibold mb-4">
            Paiements sécurisés
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-black mb-4">
            Transactions 100% protégées
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Intégration Stripe et PayPal avec gestion automatique des commissions. Vos fonds sont sécurisés jusqu&apos;à la confirmation de réception.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-white rounded-3xl shadow-2xl shadow-black/5 p-6 sm:p-8 border border-gray-100">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-sm text-gray-400">Montant total</p>
                  <p className="text-3xl sm:text-4xl font-black text-black">1 099,00 €</p>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-[#4CAF50]/10 flex items-center justify-center">
                  <svg className="w-6 h-6 text-[#4CAF50]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Prix de l&apos;article</span>
                  <span className="font-semibold">1 099,00 €</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Commission plateforme (5%)</span>
                  <span className="font-semibold text-[#E60023]">- 54,95 €</span>
                </div>
                <div className="border-t border-gray-100 pt-4 flex justify-between">
                  <span className="font-bold">Vendeur reçoit</span>
                  <span className="font-black text-[#4CAF50] text-lg">1 044,05 €</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {paymentMethods.map((method, i) => (
                  <motion.div
                    key={method.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ scale: 1.05, borderColor: method.color }}
                    className="p-4 rounded-xl border-2 border-gray-100 text-center cursor-pointer transition-colors"
                  >
                    <span className="font-bold text-sm" style={{ color: method.color }}>
                      {method.name}
                    </span>
                  </motion.div>
                ))}
              </div>

              <motion.button
                className="w-full mt-6 py-4 bg-[#4CAF50] text-white font-bold rounded-xl text-lg"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Payer en toute sécurité
              </motion.button>
            </div>

            <motion.div
              className="absolute -top-4 -right-4 px-4 py-2 bg-[#E60023] text-white text-sm font-bold rounded-full shadow-lg"
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
            >
              SSL 256-bit
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {[
              {
                title: "Escrow intelligent",
                desc: "Les fonds sont bloqués jusqu'à confirmation de la livraison par l'acheteur.",
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                ),
              },
              {
                title: "Commissions transparentes",
                desc: "Taux clairs affichés avant chaque transaction, sans frais cachés.",
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                ),
              },
              {
                title: "Remboursement garanti",
                desc: "Protection acheteur en cas de non-conformité ou litige avéré.",
                icon: (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                  </svg>
                ),
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ x: 8 }}
                className="flex gap-5 p-5 rounded-2xl bg-white border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-[#E60023]/10 text-[#E60023] flex items-center justify-center shrink-0">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-bold text-black text-lg mb-1">{feature.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PaymentSection;
