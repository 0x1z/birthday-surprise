import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { useState } from "react";

export default function BirthdayCake() {
  const [blown, setBlown] = useState(false);

  const celebrate = () => {
    if (blown) return;

    setBlown(true);

    confetti({
      particleCount: 250,
      spread: 180,
      origin: { y: 0.6 },
    });

    setTimeout(() => {
      confetti({
        particleCount: 200,
        angle: 60,
        spread: 70,
        origin: { x: 0 },
      });

      confetti({
        particleCount: 200,
        angle: 120,
        spread: 70,
        origin: { x: 1 },
      });
    }, 500);
  };

  return (
    <section
      id="cake"
      className="section"
      style={{
        flexDirection: "column",
        gap: "40px",
      }}
    >
      <motion.h1
        className="title"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        🎂 Make A Wish
      </motion.h1>

      <motion.p
        className="subtitle"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        Click the candles and make a birthday wish ❤️
      </motion.p>

      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        transition={{
          type: "spring",
          stiffness: 120,
        }}
        style={{
          position: "relative",
          marginTop: "50px",
        }}
      >
        {/* Candles */}

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "40px",
            marginBottom: "-5px",
          }}
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              onClick={celebrate}
              style={{
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: "8px",
                  height: "70px",
                  background: "#ffffff",
                  margin: "auto",
                }}
              />

              {!blown && (
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [1, .8, 1],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: .8,
                  }}
                  style={{
                    width: "18px",
                    height: "25px",
                    background: "orange",
                    borderRadius: "50% 50% 50% 50%",
                    margin: "auto",
                    marginBottom: "5px",
                    boxShadow:
                      "0 0 30px orange",
                  }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Cake */}

        <motion.div
          animate={{
            rotate: [-1, 1, -1],
          }}
          transition={{
            repeat: Infinity,
            duration: 3,
          }}
          style={{
            width: "320px",
            height: "180px",
            background:
              "linear-gradient(#ff87c5,#ff5ca8)",
            borderRadius: "15px",
            position: "relative",
            boxShadow:
              "0 20px 60px rgba(255,0,150,.35)",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "25px",
              width: "100%",
              height: "18px",
              background: "#fff",
            }}
          />

          <div
            style={{
              position: "absolute",
              top: "70px",
              width: "100%",
              height: "18px",
              background: "#fff",
            }}
          />

          <div
            style={{
              position: "absolute",
              bottom: "-18px",
              width: "360px",
              left: "-20px",
              height: "25px",
              background: "#ffe6f5",
              borderRadius: "20px",
            }}
          />
        </motion.div>
      </motion.div>

      {blown && (
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
        >
          <h2
            style={{
              textAlign: "center",
              color: "#ffd5f4",
              marginTop: "30px",
            }}
          >
            🎉 Happy Birthday My Love ❤️
          </h2>

          <p
            style={{
              textAlign: "center",
              color: "#ddd",
              marginTop: "15px",
            }}
          >
            I hope every wish you made today comes true.
          </p>
        </motion.div>
      )}
    </section>
  );
}