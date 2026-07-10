import volunteer from "../assets/projects/volunteer.png";
import psych from "../assets/projects/psych.png";


const projects = [

    {
        id:1,
    
        title:"Volunteer Management System",
    
        subtitle:"Full Stack Web Application",
    
        description:
            "A web-based volunteer management system built for volunteer registration, orientation, mobilization, reporting, and engagement",
    
        challenge:
            "The goal was to create a centralize platform that will replace the current manual process of managing, orienting, and recruiting volunteers",
    
        solution:
            "Designed and developed a Laravel-based system with responsive interfaces, integrated mapping services, secure authentication & authorization, and automated email notifications.",
    
        outcome:[
            "Launched and presented board members and executives the web application",
            "Created a User's Manual and Trained end users",
            "Tested the application during production via pilot testing",
            "Sustainability plan and goals for the version 2 of the application"
        ],
    
        backend:[
            "Laravel 12",
            "MySQL",
            "DBeaver",
        ],

        frontend:[
            "Blade",
            "Bootstrap",
        ],

        deployment:[
            "AWS",
            "Cloudflare",
            "Nginx"
        ],
    
        image: volunteer,
    
    },

    {
        id:2,
    
        title:"Company website and Landing Page",
    
        subtitle:"Full Stack Web Application",
    
        description:
            "A web-based company landing page that features the companies' products, membership accreditation, and ease of contact",
    
        challenge:
            "The goal was to create a new company website that will enhance the marketing, customer interactions, and membership accreditation",
    
        solution:
            "Designed and developed a website built using PHP with MySQL & bootstrap adding also cloudflare turnstile for public facing forms",
    
        outcome:[
            "Launched and presented board members and executives the web application",
            "Purchased and managed a new domain for the company",
            "Introduced new product catalogue page for customers",
            "Monitoring of page contact and membership accreditation process"
        ],
    
        backend:[
            "PHP",
            "MySQL",
        ],

        frontend:[
            "HTML",
            "CSS",
            "JavaScript",
            "Bootstrap",
        ],

        deployment:[
            "Hostinger",
            "HPanel",
        ],
    
        image: psych,
    
    }

];

export default projects;