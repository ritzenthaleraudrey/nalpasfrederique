import { Link } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Header() {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "Accueil", to: "/" },
    { label: "Galerie", to: "/galerie" },
    { label: "Vidéos", to: "/videos" },
    { label: "Agenda", to: "/agenda" },
    { label: "Bio", to: "/bio" },
    { label: "Presse", to: "/presse" },
    { label: "Radio / TV", to: "/radio" },
    { label: "Liens", to: "/liens" },
    { label: "Contact", to: "/contact" },
  ];

  return (
    <header
      className="
        sticky
        top-0
        z-40
        overflow-hidden
        border-b border-white/10
        shadow-2xl
        bg-gradient-to-r
        from-blue-500
        via-pink-500
        to-orange-400
      "
    >

      {/* GLOW */}
      <div
        className="
          absolute inset-0
          opacity-20
          bg-[radial-gradient(circle_at_top_left,white,transparent_35%)]
        "
      />

      {/* CONTENT */}
      <div
        className="
          relative z-10
          flex
          items-center
          justify-between
          px-6
          py-4
          max-w-7xl
          mx-auto
        "
      >

        {/* TITLE */}
        <motion.h1
          whileHover={{
            scale: 1.02,
          }}
          className="
            text-2xl
            md:text-3xl
            font-black
            text-white
            tracking-wide
            drop-shadow-lg
          "
        >
          <Link
            to="/"
            className="hover:opacity-90 transition"
          >
            Frédérique Nalpas
          </Link>
        </motion.h1>

        {/* DESKTOP MENU */}
        <nav
          className="
            hidden
            md:flex
            items-center
            gap-6
            text-sm
            font-semibold
            text-white
          "
        >

          {links.map((link, index) => (
            <motion.div
              key={index}
              whileHover={{
                y: -2,
              }}
            >
              <Link
                to={link.to}
                className="
                  relative
                  hover:text-yellow-200
                  transition
                "
              >
                {link.label}
              </Link>
            </motion.div>
          ))}

        </nav>

        {/* BURGER */}
        <motion.button
          whileTap={{
            scale: 0.92,
          }}
          className="
            md:hidden
            text-white
            text-3xl
            drop-shadow-lg
          "
          onClick={() => setOpen(true)}
        >
          ☰
        </motion.button>

      </div>

      {/* MOBILE OVERLAY */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="
              fixed
              inset-0
              bg-black/60
              backdrop-blur-sm
              z-40
              md:hidden
            "
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{
              type: "spring",
              damping: 25,
              stiffness: 180,
            }}
            className="
              fixed
              top-0
              right-0
              h-full
              w-72
              z-50
              overflow-hidden
              shadow-2xl
              border-l border-white/10
              bg-gradient-to-b
              from-blue-500
              via-pink-500
              to-orange-400
              text-white
              px-6
              py-6
              flex
              flex-col
            "
          >

            {/* GLOW */}
            <div
              className="
                absolute inset-0
                opacity-20
                bg-[radial-gradient(circle_at_top_left,white,transparent_35%)]
              "
            />

            <div className="relative z-10 flex flex-col h-full">

              {/* TOP */}
              <div className="flex items-center justify-between mb-10">

                <h2
                  className="
                    text-xl
                    font-black
                    tracking-wide
                  "
                >
                  Menu
                </h2>

                <motion.button
                  whileHover={{
                    rotate: 90,
                  }}
                  whileTap={{
                    scale: 0.9,
                  }}
                  className="
                    text-3xl
                    leading-none
                  "
                  onClick={() => setOpen(false)}
                >
                  ✕
                </motion.button>

              </div>

              {/* LINKS */}
              <div className="flex flex-col gap-3">

                {links.map((link, index) => (
                  <motion.div
                    key={index}
                    initial={{
                      opacity: 0,
                      x: 20,
                    }}
                    animate={{
                      opacity: 1,
                      x: 0,
                    }}
                    transition={{
                      delay: index * 0.05,
                    }}
                  >

                    <Link
                      to={link.to}
                      onClick={() => setOpen(false)}
                      className="
                        block
                        w-full
                        rounded-xl
                        px-4
                        py-3
                        font-semibold
                        text-white
                        hover:bg-white/10
                        hover:translate-x-1
                        transition
                      "
                    >
                      {link.label}
                    </Link>

                  </motion.div>
                ))}

              </div>

            </div>

          </motion.nav>
        )}
      </AnimatePresence>

    </header>
  );
}