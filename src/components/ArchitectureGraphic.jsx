import { FaAws } from "react-icons/fa6";
import {
  SiGithub,
  SiDocker,
  SiLaravel,
  SiMysql,
  SiCloudflare,
  SiUbuntu,
  SiNginx,
  SiGithubactions
} from "react-icons/si";
import { motion } from "framer-motion";


const nodes = [
    {
        name: "Laravel",
        icon: SiLaravel,
        color: "text-red-500",
        position: "col-start-1 row-start-1",
        skills: [
            "Laravel 12",
            "Blade",
            "REST API",
            "Feature Tests"
        ]
    },
    {
        name: "MySQL",
        icon: SiMysql,
        color: "text-sky-500",
        position: "col-start-3 row-start-1",
        skills: [
            "Schema Design",
            "Relationships",
            "Optimization"
        ]
    },
    {
        name: "Docker",
        icon: SiDocker,
        color: "text-cyan-400",
        position: "col-start-5 row-start-1",
        skills: [
            "Containers",
            "Docker Desktop",
            "Compose"
        ]
    },
    {
        name: "GitHub",
        icon: SiGithub,
        color: "text-white",
        position: "col-start-5 row-start-3",
        skills: [
            "Repositories",
            "Branching"
        ]
    },
    {
        name: "GitHub Actions",
        icon: SiGithubactions,
        color: "text-blue-400",
        position: "col-start-3 row-start-3",
        skills: [
            "CI/CD"
        ]
    },
    
    {
        name: "AWS",
        icon: FaAws,
        color: "text-orange-400",
        position: "col-start-1 row-start-3",
        skills: [
            "EC2",
            "RDS",
            "S3",
            "IAM"
        ]
    },
    {
        name: "Ubuntu",
        icon: SiUbuntu,
        color: "text-orange-600",
        position: "col-start-1 row-start-5",
        skills: [
            "Server Setup",
            "SSH",   
            "Permissions"
        ]
    },
    {
        name: "Nginx",
        icon: SiNginx,
        color: "text-green-500",
        position: "col-start-3 row-start-5",
        skills: [
            "Reverse Proxy",
            "SSL",
            "PHP-FPM"
        ]
    },
    {
        name: "Cloudflare",
        icon: SiCloudflare,
        color: "text-orange-500",
        position: "col-start-5 row-start-5",
        skills: [
            "DNS",
            "CDN",
            "Proxy",
            "WAF"
        ]
    },
    
    
];


const connections = [
    {
      id: "github-actions",
      x1: 16,
      y1: 7,
      x2: 44.5,
      y2: 7,
      delay: 0,
    },
    {
      id: "actions-docker",
      x1: 55.5,
      y1: 7,
      x2: 85,
      y2: 7,
      delay: 2,
    },
    {
      id: "docker-aws",
      x1: 89.5,
      y1: 21,
      x2: 89.5,
      y2: 42,
      delay: 4,
    },
    {
        id: "aws-cloudflare",
        x1: 90,
        y1: 47,
        x2: 55.5,
        y2: 47,
        delay: 6,
    },
    {
        id: "cloudflare-ubuntu",
        x1: 44.5,
        y1: 47,
        x2: 10,
        y2: 47,
        delay: 8,
    },
    {
      id: "ubuntu-nginx",
      x1: 10,
      y1: 61,
      x2: 10,
      y2: 80,
      delay: 10,
    },
    {
      id: "nginx-laravel",
      x1: 15,
      y1: 87,
      x2: 44.5,
      y2: 87,
      delay: 12,
    },
    {
      id: "laravel-mysql",
      x1: 55.5,
      y1: 87,
      x2: 84,
      y2: 87,
      delay: 14,
    },
  ];


export default function ArchitectureGraphic() {


    return (
        

        <div
            className="
            relative
            flex
            flex-col
            h-[600px]
            w-full
            max-w-[700px]
            rounded-3xl
            border
            border-zinc-800
            bg-zinc-900/40
            backdrop-blur-xl
            p-8
        ">
        
        <div className="mb-8 flex items-center justify-between border-b border-zinc-800 pb-4">

            <div>
                <h3 className="text-lg font-semibold text-white">
                Infrastructure Workflow
                </h3>

                <p className="text-sm text-zinc-400">
                Development → Deployment → Production
                </p>
            </div>

            <div className="flex items-center gap-2">

                <motion.div
                animate={{
                    scale: [1, 1.25, 1],
                    opacity: [0.6, 1, 0.6],
                }}
                transition={{
                    repeat: Infinity,
                    duration: 2,
                }}
                className="h-3 w-3 rounded-full bg-emerald-400"
                />

                <span className="text-xs uppercase tracking-widest text-zinc-400">
                Production Ready
                </span>

            </div>

        </div>


        <div className="relative flex-1">
            <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
            >
                {connections.map((connection) => (
                <Connection key={connection.id} {...connection} />
                ))}

            </svg>

            <div
                className="
                absolute
                inset-0
                grid
                grid-cols-5
                grid-rows-5
                place-items-center
            ">

                {
                    nodes.map((node) => (
                        <div
                            key={node.name}
                            className={node.position}
                        >
                            <Node {...node}/>
                        </div>
                    ))
                }

            </div>
        </div>


    </div>
    );
}

function Node({ icon: Icon, name, color, skills }) {
    return (
        <div className="group relative flex flex-col items-center gap-3">

            <div className="rounded-full border border-zinc-700 bg-zinc-800 p-4">

                <Icon className={`text-3xl ${color}`} />

            </div>

            <p className="text-sm text-zinc-300">

                {name}

            </p>

            <div
                className="
                    absolute
                    left-1/2
                    top-full
                    z-50
                    mt-4
                    w-48
                    -origin-top
                    -translate-x-1/2
                    scale-95
                    rounded-xl
                    border
                    border-zinc-700
                    bg-zinc-900/95
                    backdrop-blur-md
                    p-4
                    opacity-0
                    shadow-2xl
                    transition-all
                    duration-200
                    pointer-events-none
                    group-hover:scale-100
                    group-hover:opacity-100
                "
            >

                <h4 className="mb-2 font-semibold text-white">
                    {name}
                </h4>

                <ul className="space-y-1">
                    {skills.map((skill) => (
                        <li
                            key={skill}
                            className="text-sm text-zinc-300"
                        >
                            ✓ {skill}
                        </li>
                    ))}
                </ul>

            </div>

        </div>
    );
}


function Connection({ x1, y1, x2, y2, delay }) {
    return (
      <>
        <line
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke="#3f3f46"
          strokeWidth="0.5"
        />
  
        <motion.circle
          r="0.8"
          fill="#10b981"
          initial={{
            cx: x1,
            cy: y1,
            opacity: 0,
          }}
          animate={{
            cx: x2,
            cy: y2,
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            duration: 2,
            delay,
            repeat: Infinity,
            ease: "linear",
            times: [0, 0.1, 0.9, 1],
          }}
        />
      </>
    );
  }

function Line() {
    return (
        <div className="mx-auto h-8 w-px bg-emerald-500"></div>
    );
}