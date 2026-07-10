import Section from "../components/ui/Section";
import useRotatingText from "../hooks/useRotatingText";
import { AnimatePresence, motion } from "framer-motion";
import ArchitectureGraphic from "../components/ArchitectureGraphic";

export default function Hero() {


const role = useRotatingText([
    "Full Stack Web Developer",
    "Cloud & Infrastructure Engineer",
    "Aspiring DevOps Engineer",
], 3000);

    return (
<Section
    id="home"
    className="min-h-screen flex items-center"
>

  <div className="grid min-h-[700px] grid-cols-1 items-center gap-16 lg:grid-cols-2">

    <div>

      <h1 className="text-6xl md:text-7xl font-bold leading-tight">
        Ben Marcos Ramos
      </h1>

      <div className="mt-3 min-h-[3rem]">
        <AnimatePresence mode="wait">
          <motion.p
            key={role}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="text-3xl font-bold text-emerald-400"
          >
            {role}
          </motion.p>
        </AnimatePresence>
      </div>

      <p className="mt-8 text-lg leading-8 text-zinc-400">
        I design, build, deploy, and maintain modern web applications—from
        responsive Laravel and React interfaces to secure cloud infrastructure
        running on AWS.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        <a
            href="#projects"
            className="
                rounded-xl
                bg-emerald-500
                px-6
                py-3
                font-medium
                text-black
                transition
                hover:bg-emerald-400
            "
        >
            View Projects
        </a>

        <a
            href="https://drive.google.com/file/d/16cTYs5PwpzVzDgT93F_fTQwlyej2wQ4h/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="
                rounded-xl
                border
                border-zinc-700
                px-6
                py-3
                transition
                hover:border-zinc-500
            "
        >
            View Resume
        </a>
    </div>

    </div>


    <div className="flex h-full items-center justify-center">
      <ArchitectureGraphic />
    </div>

      

  </div>
</Section>
    );
  }