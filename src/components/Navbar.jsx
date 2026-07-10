import useActiveSection from "../hooks/useActiveSection";
import { useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";

export default function Navbar() {

  const links = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    {label: "Technical Expertise", id: "technicalexpertise"},
    { label: "Projects", id: "projects" },
    { label: "Credentials", id: "credentials" },
    { label: "Contact", id: "contact" },
];

const activeSection = useActiveSection(
  links.map((link) => link.id)
);

const [open, setOpen] = useState(false);


    return (
      <header className="fixed top-0 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur">
        <nav className="relative mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <h1 className="text-lg font-bold">
            beanbenben
          </h1>
  
          <ul className="hidden gap-6 text-sm md:flex">

          {
              links.map((link) => (

                <li key={link.id}>
                  <a
                      key={link.id}
                      href={`#${link.id}`}
                      className={`
                          transition
                          duration-300

                          ${
                              activeSection === link.id
                                  ? "text-emerald-400"
                                  : "text-zinc-400 hover:text-white"
                          }
                      `}
                  >

                      {link.label}

                  </a>
                </li>

              ))
          }
          </ul>


          <button
              onClick={() => setOpen(!open)}
              className="md:hidden text-2xl text-zinc-300"
          >
              {open ? <FaXmark /> : <FaBars />}
          </button>

          {
              open && (
                  <div
                      className="
                          absolute
                          top-16
                          left-0
                          w-full
                          border-b
                          border-zinc-800
                          bg-zinc-950
                          md:hidden
                      "
                  >
                      <ul className="flex flex-col p-6 gap-6">

                          {links.map((link) => (

                              <li key={link.id}>

                                  <a
                                      href={`#${link.id}`}
                                      onClick={() => setOpen(false)}
                                  >
                                      {link.label}
                                  </a>

                              </li>

                          ))}

                      </ul>
                  </div>
              )
          }

        </nav>
      </header>
    );
}