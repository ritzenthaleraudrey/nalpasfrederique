import { Link } from "react-router-dom";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Footer() {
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
    <footer
      className="
        relative
        isolate
        overflow-hidden
        border-t
        border-black/10
        shadow-md
        bg-white
        z-999
      "
    >

      {/* LIGHT EFFECT */}
      <div
        className="
          absolute
          inset-0
          z-0
          opacity-30
          bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.08),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(236,72,153,0.08),transparent_35%)]
        "
      />

      {/* CONTENT */}
      <div
        className="
          relative
          z-10
          flex
          items-center
          justify-between
          px-6
          py-4
          max-w-7xl
          mx-auto
        "
      >

        {/* LOGO */}
        <motion.h1
          whileHover={{
            scale: 1.02,
          }}
          className="
            text-2xl
            md:text-3xl
            font-black
            tracking-wide
            text-transparent
            bg-clip-text
            bg-gradient-to-r
            from-blue-500
            via-pink-500
            to-orange-400
          "
        >
          <Link
            to="/"
            className="hover:opacity-80 transition"
          >
            Frédérique Nalpas
          </Link>
        </motion.h1>

        {/* MENU DESKTOP */}
        <nav
          className="
            hidden
            md:flex
            items-center
            gap-6
            text-sm
            font-bold
            text-blue-800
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
                  hover:text-pink-500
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
            text-blue-800
            text-3xl
          "
          onClick={() => setOpen(true)}
        >
          ☰
        </motion.button>

      </div>

      {/* OVERLAY MOBILE */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            className="
              fixed
              inset-0
              bg-black/50
              backdrop-blur-sm
              z-40
              md:hidden
            "
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* MENU MOBILE */}
      <AnimatePresence>

        {open && (

          <motion.nav
            initial={{
              x: "100%",
            }}
            animate={{
              x: 0,
            }}
            exit={{
              x: "100%",
            }}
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
              bg-white
              border-l
              border-black/10
              shadow-2xl
              px-6
              py-6
            "
          >

            {/* HALO MENU */}
            <div
              className="
                absolute
                inset-0
                opacity-30
                bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.12),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(236,72,153,0.12),transparent_35%)]
              "
            />

            <div className="relative z-10">

              {/* TOP */}
              <div className="flex justify-between items-center mb-10">

                <h2
                  className="
                    text-xl
                    font-black
                    text-transparent
                    bg-clip-text
                    bg-gradient-to-r
                    from-blue-500
                    via-pink-500
                    to-orange-400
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
                  onClick={() => setOpen(false)}
                  className="
                    text-3xl
                    text-blue-800
                  "
                >
                  ✕
                </motion.button>

              </div>

              {/* LIENS */}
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
                      onClick={() =>
                        setOpen(false)
                      }
                      className="
                        block
                        rounded-xl
                        px-4
                        py-3
                        font-bold
                        text-blue-800
                        hover:bg-pink-100
                        hover:text-pink-600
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

    </footer>
  );
}