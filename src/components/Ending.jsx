import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";

export default function Ending() {
  return (
    <section
      id="ending"
      className="section"
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "100px 20px",
      }}
    >
      <motion.div
        className="glass card center"
        initial={{
          opacity: 0,
          scale: 0.9,
        }}
        whileInView={{
          opacity: 1,
          scale: 1,
        }}
        viewport={{ once: true }}
        transition={{
          duration: 1,
        }}
      >
        <motion.div
          animate={{
            scale: [1, 1.25, 1],
          }}
          transition={{
            duration: 1.4,
            repeat: Infinity,
          }}
        >
          <FaHeart
            size={90}
            color="#ff4da6"
          />
        </motion.div>

        <motion.h1
          className="title"
          style={{
            marginTop: "40px",
          }}
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
        >
          Happy Birthday ❤️
        </motion.h1>

        <motion.p
          className="subtitle"
          style={{
            maxWidth: "700px",
            marginTop: "40px",
            fontSize: "1.25rem",
          }}
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          transition={{
            delay: 0.5,
          }}
          viewport={{ once: true }}
        >
          Distance may have kept us apart today
          <br />
          but it can never change how much you mean to me
          <br />
          <br />
          I hope this little surprise made you smile
          <br />
          One day, instead of watching this on a screen
          <br />
          Ill celebrate your birthday right beside you
          <br />
          <br />
          Until then...
          <br />
          Know that you are deeply loved
        </motion.p>

        <motion.h2
          initial={{
            opacity: 0,
          }}
          whileInView={{
            opacity: 1,
          }}
          transition={{
            delay: 1.5,
          }}
          viewport={{ once: true }}
          style={{
            marginTop: "60px",
            color: "#ffc6eb",
            fontWeight: "300",
          }}
        >
          Forever Yours ❤️
        </motion.h2>

        <motion.div
          animate={{
            opacity: [0.3, 1, 0.3],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          style={{
            marginTop: "60px",
            color: "#ffffff88",
          }}
        >
          ✨ Thank you for reading ✨
        </motion.div>
      </motion.div>
    </section>
  );
}