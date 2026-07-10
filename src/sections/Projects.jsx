import Section from "../components/ui/Section";
import projects from "../data/projects";
import ProjectCard from "../components/projects/ProjectCard";

export default function Projects(){

    return(

        <Section
            id="projects"
            className="py-28"
        >

        <div className="max-w-7xl mx-auto">

          <p className="uppercase tracking-[0.35em] text-emerald-400">

          FEATURED PROJECTS

          </p>

          <h2 className="mt-4 text-5xl font-bold">

          Real-world applications I've designed, developed, tested, and deployed.

          </h2>

          <p className="mt-6 max-w-3xl text-zinc-400 leading-8">
          With each project created I gained new skills and 
          focused on improving the applications I created with 
          every skill I gain. 
          </p>

          <div className="mt-20 space-y-32">

            {
                projects.map((project, index)=>(

                    <ProjectCard

                        key={project.id}

                        project={project}

                        reverse={index % 2 === 1}

                    />

                ))
            }

          </div>



        </div>

        </Section>

    )

}