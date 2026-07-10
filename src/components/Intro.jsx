import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const messages = [
  "There are more than 8 billion people in this world...",
  "Yet somehow...",
  "My favourite person...",
  "Is reading this right now ❤️",
];

export default function Intro({ onStart }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index >= messages.length - 1) return;

    const timer = setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, 2800);

    return () => clearTimeout(timer);
  }, [index]);

  return (
    <section
      className="center"
      style={{
        height: "100vh",
        position: "relative",
        zIndex: 5,
      }}
    >
      <motion.div
        className="glass card center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{ duration: 1 }}
      >
        <motion.h1
          key={index}
          className="title"
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
          }}
          transition={{
            duration: 1,
          }}
        >
          {messages[index]}
        </motion.h1>

        {index === messages.length - 1 && (
          <>
            <motion.h2
              style={{
                marginTop: 60,
                fontSize: "2.5rem",
                textAlign: "center",
              }}
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 1,
              }}
            >
              🎉 Happy Birthday 🎉
            </motion.h2>

            <motion.h3
              style={{
                marginTop: 15,
                color: "#ffc8f3",
                fontWeight: 300,
                textAlign: "center",
              }}
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 2,
              }}
            >
              I made something just for you...
            </motion.h3>

            <motion.button
              className="primaryButton"
              whileHover={{
                scale: 1.08,
              }}
              whileTap={{
                scale: .95,
              }}
              initial={{
                opacity: 0,
              }}
              animate={{
                opacity: 1,
              }}
              transition={{
                delay: 3,
              }}
              onClick={onStart}
            >
              Begin Our Journey ❤️
            </motion.button>
          </>
        )}
      </motion.div>
    </section>
  );
}