import { motion } from "framer-motion";

export default function StrengthCard({
    title,
    children,
    icon
}) {

    return (

        <motion.div

            whileHover={{
                y: -6
            }}

            className="
                rounded-2xl
                border
                border-zinc-800
                bg-zinc-900/60
                p-6
            "

        >

            <div className="mb-4 text-3xl text-emerald-400">

                {icon}

            </div>

            <h3 className="mb-3 font-semibold">

                {title}

            </h3>

            <div className="space-y-2 text-sm text-zinc-400">

                {children}

            </div>

        </motion.div>

    );

}