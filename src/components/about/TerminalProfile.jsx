import { motion } from "framer-motion";
import {
    FaCircle,
    FaLinux,
    FaServer,
    FaAws,
} from "react-icons/fa";
import profile from "../../assets/profile_pic.jpg";

export default function TerminalProfile() {

    return (

        <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .7 }}

            className="
                overflow-hidden
                rounded-3xl
                border
                border-zinc-800
                bg-zinc-900
                shadow-2xl
            "
        >

            {/* Header */}

            <div
                className="
                    flex
                    items-center
                    justify-between
                    border-b
                    border-zinc-800
                    bg-zinc-950
                    px-5
                    py-3
                "
            >

                <div className="flex gap-2">

                    <FaCircle className="text-red-400 text-xs" />
                    <FaCircle className="text-yellow-400 text-xs" />
                    <FaCircle className="text-green-400 text-xs" />

                </div>

                <p className="text-sm text-zinc-500">

                    benramos36@gmail.com

                </p>

            </div>

            {/* Body */}

            <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 items-center">

                    <div className="md:col-span-2 space-y-5 font-mono text-sm">
                        <Command
                            label="whoami"
                            value="Ben Marcos Ramos"
                        />

                        <Command
                            label="role"
                            value="Full Stack Web Developer"
                        />

                        <Command
                            label="currently-learning"
                            value="DevOps • CI/CD • Docker"
                        />

                        <Command
                            label="location"
                            value="Philippines"
                        />

                        <Command
                            label="deployment-status"
                            value="Production Ready"
                            success
                        />
                    </div>

                    <div className="md:col-span-2 flex items-start justify-center">

                        <img
                            src={profile}
                            alt="Ben Marcos Ramos"
                            className="
                                h-64
                                w-64
                                rounded-2xl
                                border
                                border-zinc-700
                                object-cover
                                shadow-xl
                                transition-all
                                duration-300
                                hover:scale-105
                                hover:border-emerald-400
                            "
                        />

                    </div>
                </div>

                    <div className="pt-4 mt-6 border-t border-zinc-800">

                        <div className="grid grid-cols-3 gap-6">

                            <IconItem
                                icon={<FaLinux />}
                                label="Linux"
                            />

                            <IconItem
                                icon={<FaAws />}
                                label="AWS"
                            />

                            <IconItem
                                icon={<FaServer />}
                                label="Servers"
                            />

                        </div>

                    </div>

            </div>

        </motion.div>

    );

}

function Command({
    label,
    value,
    success = false
}) {

    return (

        <div>

            <p className="text-emerald-400">

                $ {label}

            </p>

            <p
                className={`
                    mt-1
                    ${
                        success
                            ? "text-emerald-300"
                            : "text-zinc-300"
                    }
                `}
            >

                {value}

            </p>

        </div>

    );

}

function IconItem({
    icon,
    label
}) {

    return (

        <div className="text-center">

            <div
                className="
                    mx-auto
                    mb-2
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-full
                    bg-zinc-800
                    text-xl
                    text-emerald-400
                "
            >

                {icon}

            </div>

            <p className="text-zinc-400">

                {label}

            </p>

        </div>

    );

}