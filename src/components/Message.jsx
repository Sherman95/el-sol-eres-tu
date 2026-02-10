import { motion } from 'framer-motion';

export default function Message({ onContinue }) {
    const text = "sé que amas a luis miguel... y esta pregunta merece su propio escenario";
    const words = text.split(" ");

    const container = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: { staggerChildren: 0.12, delayChildren: 0.5 },
        }),
    };

    const child = {
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
        hidden: {
            opacity: 0,
            y: 20,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
    };

    return (
        <motion.div
            className="flex flex-col items-center justify-center min-h-[100dvh] bg-rich-black text-soft-white px-8 text-center relative overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
        >
            {/* Contexto emocional */}
            <motion.div
                className="flex flex-wrap justify-center overflow-hidden mb-16 max-w-3xl z-10"
                variants={container}
                initial="hidden"
                animate="visible"
            >
                {words.map((word, index) => (
                    <motion.span
                        variants={child}
                        style={{ marginRight: "0.25em" }}
                        key={index}
                        className="text-xl md:text-3xl font-light font-inter leading-relaxed tracking-wide text-soft-white/90"
                    >
                        {word}
                    </motion.span>
                ))}
            </motion.div>

            {/* Luces doradas suaves (Simulated with absolute positioned divs) */}
            <motion.div
                className="absolute top-1/4 left-1/4 w-32 h-32 bg-gold/20 rounded-full blur-[100px]"
                animate={{ opacity: [0.2, 0.5, 0.2], scale: [1, 1.2, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute bottom-1/3 right-1/3 w-48 h-48 bg-gold/10 rounded-full blur-[120px]"
                animate={{ opacity: [0.1, 0.3, 0.1], scale: [1, 1.5, 1] }}
                transition={{ duration: 6, repeat: Infinity, delay: 1, ease: "easeInOut" }}
            />

            <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 5.5, duration: 1 }}
                className="mt-8 text-gold border-b border-gold pb-1 hover:text-white hover:border-white transition-colors duration-500 z-10 font-playfair italic text-lg"
                onClick={onContinue}
            >
                continuar &rarr;
            </motion.button>
        </motion.div>
    );
}
