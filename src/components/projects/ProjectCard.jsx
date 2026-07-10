import { motion } from "framer-motion";
import { FaCheckCircle, FaGithub, FaExternalLinkAlt } from "react-icons/fa";


export default function ProjectCard({ project }) {
    return (
        <motion.article
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .35 }}
            whileHover={{
                y: -8,
                boxShadow: "0 0 40px rgba(16,185,129,.15)",
            }}
            className="
                overflow-hidden
                rounded-3xl
                border
                border-zinc-800
                bg-zinc-900/50
                backdrop-blur-xl
            "
        >

            <div className="
                flex
                items-center
                justify-between
                border-b
                border-zinc-800
                bg-zinc-950
                px-6
                py-4
            ">

                <div className="flex gap-2">

                    <div className="h-3 w-3 rounded-full bg-red-400"></div>

                    <div className="h-3 w-3 rounded-full bg-yellow-400"></div>

                    <div className="h-3 w-3 rounded-full bg-green-400"></div>

                </div>

                <p className="text-sm text-zinc-500">

                    {project.title}

                </p>

            </div>

            <div className="grid gap-12 p-10 lg:grid-cols-2">

                <div>
                    <div
                        className="
                            aspect-video
                            rounded-2xl
                            border
                            border-zinc-800
                            bg-zinc-950
                            flex
                            items-center
                            justify-center
                        "
                    >

                        <motion.img
                            src={project.image}
                            alt={project.title}
                            className="
                                aspect-video
                                w-full
                                object-cover
                            "
                            whileHover={{
                                scale: 1.04
                            }}
                            transition={{
                                duration: .4
                            }}
                        />

                    </div>

                    <h4 className="mt-5 mb-4 font-semibold">

                        Backend & Database

                    </h4>

                    
                    <div className="flex flex-wrap gap-3 mt-5">

                        {project.backend.map((tech) => (

                            <span
                                key={tech}
                                className="
                                    rounded-full
                                    border
                                    border-zinc-700
                                    bg-zinc-800/60
                                    px-4
                                    py-2
                                    text-sm
                                    text-zinc-300
                                "
                            >

                                {tech}

                            </span>

                        ))}

                    </div>

                    <h4 className="mt-5 mb-4 font-semibold">

                        Frontend & UI

                    </h4>

                    
                    <div className="flex flex-wrap gap-3 mt-5">

                        {project.frontend.map((tech) => (

                            <span
                                key={tech}
                                className="
                                    rounded-full
                                    border
                                    border-zinc-700
                                    bg-zinc-800/60
                                    px-4
                                    py-2
                                    text-sm
                                    text-zinc-300
                                "
                            >

                                {tech}

                            </span>

                        ))}

                    </div>

                    <h4 className="mt-5 mb-4 font-semibold">

                        Infrastructure & Security

                    </h4>

                    
                    <div className="flex flex-wrap gap-3 mt-5">

                        {project.deployment.map((tech) => (

                            <span
                                key={tech}
                                className="
                                    rounded-full
                                    border
                                    border-zinc-700
                                    bg-zinc-800/60
                                    px-4
                                    py-2
                                    text-sm
                                    text-zinc-300
                                "
                            >

                                {tech}

                            </span>

                        ))}

                    </div>

                </div>

                <div className="space-y-8">

                    <div>

                        <p className="text-sm uppercase tracking-[0.3em] text-emerald-400">

                            {project.subtitle}

                        </p>

                        <h3 className="mt-2 text-4xl font-bold">

                            {project.title}

                        </h3>

                    </div>

                    <div>

                        <h4 className="font-semibold text-white">

                            Challenge

                        </h4>

                        <p className="mt-3 leading-8 text-zinc-400">

                            {project.challenge}

                        </p>

                    </div>

                    <div>

                        <h4 className="font-semibold text-white">

                            Solution

                        </h4>

                        <p className="mt-3 leading-8 text-zinc-400">

                            {project.solution}

                        </p>

                    </div>

                    <div>

                        <h4 className="font-semibold text-white">
                            Outcomes
                        </h4>

                        <div className="mt-4 grid gap-3">

                            {project.outcome.map((item) => (

                                <motion.div
                                    key={item}
                                    whileHover={{ x: 6 }}
                                    className="
                                        flex
                                        items-center
                                        gap-3
                                        rounded-xl
                                        border
                                        border-zinc-800
                                        bg-zinc-800/40
                                        px-4
                                        py-3
                                    "
                                >

                                    <FaCheckCircle className="text-emerald-400" />

                                    <span className="text-zinc-300">
                                        {item}
                                    </span>

                                </motion.div>

                            ))}

                        </div>

                    </div>





                </div>


            </div>

        </motion.article>
    );
}