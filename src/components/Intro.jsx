import { motion } from 'framer-motion';

export default function Intro({ onContinue }) {
    return (
        <motion.div
            className="flex flex-col items-center justify-center min-h-[100dvh] bg-rich-black text-soft-white px-8 text-center relative overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
        >
            <motion.h1
                className="text-4xl md:text-5xl font-playfair mb-16 text-center px-4 leading-tight tracking-wide font-light"
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8, duration: 1.5, ease: "easeOut" }}
            >
                antes de preguntarte algo...
            </motion.h1>

            <motion.button
                className="px-10 py-3 border border-gold/50 text-gold font-inter tracking-[0.3em] text-xs md:text-sm hover:bg-gold hover:text-rich-black transition-all duration-700 rounded-sm uppercase"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5, duration: 1.5 }}
                onClick={onContinue}
                whileHover={{ scale: 1.05, letterSpacing: "0.35em" }}
            >
                continuar
            </motion.button>
        </motion.div>
    );
}
