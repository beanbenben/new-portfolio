import Section from "../components/ui/Section";
import { motion } from "framer-motion";
import SkillCard from "../components/expertise/SkillCard";
import {
    FaCode,
    FaCloud,
    FaTools,
} from "react-icons/fa";

export default function TechnicalExpertise() {

    return (

        <Section
            id="technicalexpertise"
            className="py-28"
        >

            <div className="max-w-6xl mx-auto">

                <p className="mb-3 uppercase tracking-[0.35em] text-emerald-400">

                    TECHNICAL EXPERTISE

                </p>

                <h2 className="text-5xl font-bold">

                    Building applications from idea to production.

                </h2>

                <motion.div
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    variants={{
                        hidden: {},
                        show: {
                            transition: {
                                staggerChildren: 0.18,
                            },
                        },
                    }}
                    className="mt-20 grid gap-8 lg:grid-cols-3"
                >

                    <SkillCard
                        title="Development"
                        icon={<FaCode />}
                        items={[
                            "Laravel 12",
                            "React",
                            "JavaScript",
                            "Bootstrap 5",
                            "Tailwind CSS",
                            "REST APIs",
                            "MySQL"
                        ]}
                    />

                    <SkillCard
                        title="Infrastructure"
                        icon={<FaCloud />}
                        items={[
                            "AWS (EC2, RDS, S3)",
                            "Ubuntu Server",
                            "Docker",
                            "Cloudflare",
                            "Nginx + PHP-FPM",
                            "GitHub Actions"
                        ]}
                    />

                    <SkillCard
                        title="Engineering Workflow"
                        icon={<FaTools />}
                        items={[
                            "Google Maps API",
                            "SMTP2GO",
                            "Weather API",
                            "GEOJSON",
                            "Feature Testing",
                            "User Documentation",
                            "End User Training"
                        ]}
                    />

                </motion.div>

            </div>

        </Section>

    );

}