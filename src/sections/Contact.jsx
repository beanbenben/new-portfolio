import Section from "../components/ui/Section";
import { motion } from "framer-motion";

import {
    FaGithub,
    FaLinkedin,
    FaEnvelope,
} from "react-icons/fa";

export default function Contact() {
    return (
        <Section id="contact">

            <div className="mb-16 text-center">

                <p className="text-sm uppercase tracking-[0.35em] text-emerald-400">
                    Contact
                </p>

                <h2 className="mt-4 text-5xl font-bold">
                    Let's Build Something
                </h2>

                <p className="mx-auto mt-6 max-w-3xl text-lg text-zinc-400">
                    Interested in web development, cloud infrastructure,
                    deployment pipelines, or collaboration? Feel free to
                    reach out.
                </p>

            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="
                    rounded-3xl
                    border
                    border-zinc-800
                    bg-zinc-900/50
                    backdrop-blur-xl
                    overflow-hidden
                "
            >

                {/* Terminal Header */}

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

                        <div className="h-3 w-3 rounded-full bg-red-400" />

                        <div className="h-3 w-3 rounded-full bg-yellow-400" />

                        <div className="h-3 w-3 rounded-full bg-green-400" />

                    </div>

                    <span className="text-sm text-zinc-500">
                        contact.sh
                    </span>

                </div>

                {/* Terminal Body */}

                <div className="space-y-6 p-8 font-mono">

                    <Command
                        icon={FaEnvelope}
                        label="email"
                        value="benramos36@gmail.com"
                        href="mailto:benramos36@gmail.com"
                    />

                    <Command
                        icon={FaGithub}
                        label="github"
                        value="github.com/beanbenben"
                        href="https://github.com/beanbenben"
                    />

                    <Command
                        icon={FaLinkedin}
                        label="linkedin"
                        value="linkedin.com/in/benmarcosramos"
                        href="https://www.linkedin.com/in/benmarcosramos/"
                    />

                    <Command
                        label="status"
                        value="Available for opportunities"
                        success
                    />

                </div>

            </motion.div>

        </Section>
    );
}

function Command({
  icon: Icon,
  label,
  value,
  href,
  success = false,
}) {
    return (
      <div className="flex flex-col gap-2 md:flex-row md:items-center">

        <span className="flex items-center gap-2 text-emerald-400">

            {Icon && <Icon />}

            $ {label}

        </span>

        {href ? (

            <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="
                    flex
                    items-center
                    gap-2
                    text-zinc-300
                    transition
                    hover:text-emerald-400
                "
            >

                {value}

            

            </a>

        ) : (

            <span
                className={
                    success
                        ? "text-emerald-300"
                        : "text-zinc-300"
                }
            >
                {value}
            </span>

        )}
    </div>
    );
}