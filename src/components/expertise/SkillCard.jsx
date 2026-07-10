import { motion } from "framer-motion";
import { FaCheckCircle } from "react-icons/fa";

export default function SkillCard({

    title,

    icon,

    items

}) {

    return (

        <motion.div
            variants={{
                hidden: {
                    opacity: 0,
                    y: 30,
                },
                show: {
                    opacity: 1,
                    y: 0,
                },
            }}

            whileHover={{
                y: -8,
                scale: 1.02,
                boxShadow: "0 0 40px rgba(16,185,129,.15)",
            }}

            transition={{
                duration: .2
            }}

            className="
                rounded-3xl
                border
                border-zinc-800
                bg-zinc-900/60
                p-7
            "

        >

            <div className="mb-5 flex items-center gap-4">

                <div className="text-4xl">

                    {icon}

                </div>

                <h3 className="text-xl font-semibold">

                    {title}

                </h3>

            </div>

            <ul className="space-y-3">

                {items.map((item) => (

                    <li
                        key={item}
                        className="
                            text-zinc-400
                            flex
                            items-center
                            gap-3
                        "
                    >

                        <FaCheckCircle className="text-emerald-400 text-sm shrink-0" />

                        {item}

                    </li>

                ))}

            </ul>

        </motion.div>

    );

}