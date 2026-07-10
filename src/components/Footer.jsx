export default function Footer() {
    return (
      <footer className="border-t border-zinc-800 py-8 text-center text-zinc-400">
        © {new Date().getFullYear()} Ben Marcos Ramos. All rights reserved.

        <p className="mt-3 text-center text-sm text-zinc-600">

            Built with React, Tailwind CSS, and Framer Motion.

        </p>
      </footer>
    );
  }