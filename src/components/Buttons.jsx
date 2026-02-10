import { motion } from 'framer-motion';

export default function Buttons({ onAccept }) {
    return (
        <motion.div
            className="flex flex-col items-center justify-center min-h-[100dvh] bg-rich-black text-gold z-10 relative px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
        >
            <div className="flex flex-col md:flex-row gap-6 md:gap-12 w-full justify-center items-center max-w-4xl">
                <motion.button
                    className="w-full md:w-auto px-8 py-4 border border-gold/60 text-gold hover:bg-gold hover:text-rich-black transition-all duration-500 text-lg md:text-xl font-playfair min-w-[280px] tracking-wide bg-black/40 backdrop-blur-sm shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
                    whileHover={{ scale: 1.02, borderColor: "#D4AF37", boxShadow: "0 0 30px rgba(212,175,55,0.15)" }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 }}
                    onClick={() => onAccept("incondicional")}
                >
                    🌞 La Incondicional
                </motion.button>

                <motion.button
                    className="w-full md:w-auto px-8 py-4 border border-gold/60 text-gold hover:bg-gold hover:text-rich-black transition-all duration-500 text-lg md:text-xl font-playfair min-w-[280px] tracking-wide bg-black/40 backdrop-blur-sm shadow-[0_4px_20px_rgba(0,0,0,0.3)]"
                    whileHover={{ scale: 1.02, borderColor: "#D4AF37", boxShadow: "0 0 30px rgba(212,175,55,0.15)" }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.7 }}
                    onClick={() => onAccept("quedar")}
                >
                    🌹 Ahora te puedes quedar
                </motion.button>
            </div>
        </motion.div>
    );
}
