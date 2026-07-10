import { motion } from "framer-motion";
import {
  FaSmile,
  FaHeart,
  FaHandsHelping,
  FaStar,
} from "react-icons/fa";

const qualities = [
  {
    icon: <FaSmile />,
    title: "Your Beautiful Smile",
    text: "Your smile has a way of making even my worst days feel brighter seeing you happy is one of my favourite feelings.",
  },
  {
    icon: <FaHeart />,
    title: "Your Kind Heart",
    text: "You care so deeply about the people around you your kindness and compassion are some of the things i admire the most.",
  },
  {
    icon: <FaHandsHelping />,
    title: "Your Understanding Nature",
    text: "Thank you for listening to me supporting me and always trying to understand my point of view i truly appreciate you for that.",
  },
  {
    icon: <FaStar />,
    title: "Your Future",
    text: "I believe in you more than you know i hope this year brings you happiness, success good health and every dream you've been wishing for.",
  },
];

export default function Timeline() {
  return (
    <section
      id="timeline"
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "100px 20px",
      }}
    >
      <div
        style={{
          width: "900px",
          maxWidth: "95%",
        }}
      >
        <motion.h1
          className="title"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          What Makes You So Special ❤️
        </motion.h1>

        <motion.p
          className="subtitle"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{ marginBottom: "70px" }}
        >
          There are so many reasons why you're amazing.
          Here are just a few of them.
        </motion.p>

        {qualities.map((item, index) => (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              x: index % 2 === 0 ? -80 : 80,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{ once: true }}
            transition={{
              duration: 0.8,
              delay: index * 0.2,
            }}
            className="glass"
            style={{
              padding: "35px",
              marginBottom: "30px",
              display: "flex",
              gap: "25px",
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: "70px",
                height: "70px",
                borderRadius: "50%",
                background:
                  "linear-gradient(135deg,#ff4da6,#8b5cf6)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                color: "white",
                fontSize: "30px",
                flexShrink: 0,
                boxShadow: "0 0 25px rgba(255,0,150,.4)",
              }}
            >
              {item.icon}
            </div>

            <div>
              <h2
                style={{
                  color: "#ffd8ef",
                  marginBottom: "12px",
                }}
              >
                {item.title}
              </h2>

              <p
                style={{
                  color: "#ddd",
                  lineHeight: "1.8",
                }}
              >
                {item.text}
              </p>
            </div>
          </motion.div>
        ))}

        <motion.h2
          style={{
            marginTop: "60px",
            textAlign: "center",
            color: "#ffb7e3",
            fontWeight: 300,
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          And these are only a few reasons...
          <br />
          There are countless more that make you the wonderful person you are.
          ❤️
        </motion.h2>
      </div>
    </section>
  );
}