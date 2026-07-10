import Section from "../components/ui/Section";
import TerminalProfile from "../components/about/TerminalProfile";
import StrengthCard from "../components/about/StrengthCard";

export default function About() {
  return (
    <Section
      id="about"
      className="py-28"
    >
      <div className="grid gap-16 lg:grid-cols-2">

      <TerminalProfile />

        <div>
          <p className="mb-4 uppercase tracking-[0.35em] text-emerald-400">

            ABOUT ME

          </p>

          <p className="mt-8 leading-8 text-zinc-400">
              I started as a L1 IT support from a small company then
              upskilled and became a full-stack developer with more than 
              6+ years experience in the IT industry. My goal is not just becoming
              a software engineer but an all around IT expert that help people with technology.
          </p>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">

          <StrengthCard
              title="Development"
              icon="💻"
          >
              <p>Laravel 12</p>
              <p>React</p>
              <p>REST APIs</p>
              <p>MySQL</p>
          </StrengthCard>

          <StrengthCard
              title="Infrastructure"
              icon="☁️"
          >
              <p>AWS</p>
              <p>Ubuntu</p>
              <p>Docker</p>
              <p>Cloudflare</p>
          </StrengthCard>

          <StrengthCard
              title="Operations"
              icon="🛡️"
          >
              <p>Nginx</p>
              <p>CI/CD</p>
              <p>User Manuals</p>
              <p>Training</p>
          </StrengthCard>

          </div>

        </div>

      </div>
    </Section>
  );
}