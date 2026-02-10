import { motion } from 'framer-motion';

export default function Question({ onContinue }) {
    return (
        <motion.div
            className="flex flex-col items-center justify-center min-h-[100dvh] bg-rich-black text-gold z-10 relative px-4 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
        >
            {/* Background Fusion: Dark Forest (Twilight) + Concert Spotlight (Luis Miguel) */}
            <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_0%,#1a2e35_0%,#0B0B0B_60%)] opacity-80" />
            <div className="absolute inset-0 z-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10" />

            {/* Spotlight Effect */}
            <motion.div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[80vh] bg-[conic-gradient(from_0deg_at_50%_0%,transparent_45%,rgba(212,175,55,0.08)_50%,transparent_55%)] blur-3xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 3, delay: 1 }}
            />

            <div className="z-10 flex flex-col items-center">
                <motion.p
                    className="text-lg md:text-2xl font-light mb-16 text-soft-white/80 italic font-playfair tracking-wide"
                    initial={{ y: 20, opacity: 0, filter: "blur(10px)" }}
                    animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                    transition={{ delay: 0.5, duration: 2 }}
                >
                    "para mí, tú eres la canción que nunca quiero que termine"
                </motion.p>

                <motion.h2
                    className="text-4xl md:text-6xl font-playfair mb-24 text-transparent bg-clip-text bg-gradient-to-b from-gold via-[#FDF5E6] to-gold drop-shadow-[0_0_15px_rgba(212,175,55,0.3)] leading-tight tracking-wider"
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 2.5, duration: 1.5, type: "spring", stiffness: 40 }}
                >
                    ¿quieres ser mi san valentín?
                </motion.h2>

                <motion.button
                    className="px-12 py-4 bg-transparent border border-gold/40 text-gold font-inter tracking-[0.3em] text-xs md:text-sm hover:bg-gold/10 hover:border-gold hover:shadow-[0_0_20px_rgba(212,175,55,0.2)] transition-all duration-700 rounded-sm uppercase backdrop-blur-sm"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 4.5, duration: 1.5 }}
                    onClick={onContinue}
                    whileHover={{ scale: 1.05 }}
                >
                    responder
                </motion.button>
            </div>
        </motion.div>
    );
}
