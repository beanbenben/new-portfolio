import { motion } from "framer-motion";
import logo from "../assets/portfolio-pic.png";

export default function LoadingScreen() {
    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="
                fixed
                inset-0
                z-[9999]
                flex
                flex-col
                items-center
                justify-center
                bg-zinc-950
            "
        >
            <motion.div
                animate={{
                    rotate: 360,
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear",
                }}
                className="
                    h-16
                    w-16
                    rounded-full
                    border-4
                    border-zinc-700
                    border-t-emerald-400
                "
            />

            <motion.img
                src={logo}
                alt="Ben Marcos Ramos"
                initial={{
                    opacity: 0,
                    scale: 0.9,
                }}
                animate={{
                    opacity: 1,
                    scale: 1,
                }}
                transition={{
                    delay: 0.3,
                    duration: 0.5,
                }}
                className="
                    mt-8
                    h-32
                    w-32
                    object-contain
                "
            />

            <p className="mt-2 text-zinc-500">
                Building • Deploying • Scaling
            </p>
        </motion.div>
    );
}