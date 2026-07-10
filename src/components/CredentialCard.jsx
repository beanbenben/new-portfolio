import { motion } from "framer-motion";
import {
    FaAward,
    FaCertificate,
} from "react-icons/fa";

export default function CredentialCard({ credential }) {
    const Icon =
        credential.type === "Eligibility"
            ? FaAward
            : FaCertificate;

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .5 }}
            whileHover={{
                y: -6,
                boxShadow: "0 0 30px rgba(16,185,129,.12)",
            }}
            className="
                rounded-3xl
                border
                border-zinc-800
                bg-zinc-900/50
                p-8
                backdrop-blur-xl
            "
        >

            <div className="flex items-start justify-between">


                <div className="rounded-2xl bg-zinc-800 p-4">

                    <Icon className="text-2xl text-emerald-400" />

                </div>

                <span className="text-sm text-zinc-500">
                    {credential.year}
                </span>

            </div>

            <h3 className="mt-6 text-2xl font-bold">

                {credential.title}

            </h3>

            <div className="mt-6 overflow-hidden rounded-2xl border border-zinc-800">

                <img
                    src={credential.image}
                    alt={credential.title}
                    className="
                         h-52
                        w-full
                        object-contain
                        bg-zinc-950
                        p-2
                    "
                />

            </div>

            <p className="mt-2 text-emerald-400">

                {credential.issuer}

            </p>

            <p className="mt-5 leading-7 text-zinc-400">

                {credential.description}

            </p>

        </motion.div>
    );
}