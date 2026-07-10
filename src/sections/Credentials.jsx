import Section from "../components/ui/Section";
import { credentials } from "../data/credentials";
import CredentialCard from "../components/CredentialCard";

export default function Credentials() {
    return (
        <Section id="credentials">

            <div className="mb-16 text-center">

                <p className="text-sm uppercase tracking-[0.35em] text-emerald-400">
                    Learning Journey
                </p>

                <h2 className="mt-4 text-5xl font-bold">
                    Certifications & Credentials
                </h2>

                <p className="mx-auto mt-6 max-w-3xl text-lg text-zinc-400">
                    Professional certifications, examinations, and continuous learning that support my work in software engineering and cloud infrastructure.
                </p>

            </div>

            <div className="grid gap-8 md:grid-cols-2">

                {credentials.map((credential) => (

                    <CredentialCard
                        key={credential.title}
                        credential={credential}
                    />

                ))}

            </div>

        </Section>
    );
}