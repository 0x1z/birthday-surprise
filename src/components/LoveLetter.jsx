import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const letter = `Happy Birthday, My Love ❤️

Today is all about celebrating you.

Even though distance keeps us apart it can never change how much you mean to me.

Thank you for celebrating your happy moments with me and sharing your beautiful smile .
Thank you for always waiting for me even thou you are tired and talking to me .
Thank you for every memory we have made together.

I hope today reminds you how loved you are.

I wish I could celebrate your bithday with you
hold your hand
go out with you 
and make some amazing new memories with you.

Until that day comes...

know that somewhere in this world i am waiting for you
and i am happy for you 
you are the most cooperative
 and understanding partner lovey.

Happy Birthday once again.

I love you more than words can ever explain.

❤️`;

export default function LoveLetter() {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    let i = 0;
    // Two characters per tick instead of one — same overall typing speed,
    // half the re-renders, so it reads just as smooth but is lighter on
    // React while it runs (especially while other animations are active).
    const step = 2;

    const interval = setInterval(() => {
      i += step;
      setDisplayed(letter.slice(0, i));

      if (i >= letter.length) clearInterval(interval);
    }, 40);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="letter"
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "100px 20px",
      }}
    >
      <motion.div
        className="glass"
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        style={{
          width: "900px",
          maxWidth: "95%",
          padding: "60px",
          borderRadius: "25px",
        }}
      >
        <motion.h1
          className="title"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          💌 A Letter For You
        </motion.h1>

        <pre
          style={{
            marginTop: "50px",
            whiteSpace: "pre-wrap",
            fontSize: "1.2rem",
            lineHeight: "2",
            color: "#ffe9fa",
            fontFamily: "'Caveat', cursive",
          }}
        >
          {displayed}
        </pre>

        <motion.h2
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 2 }}
          style={{
            marginTop: "60px",
            textAlign: "right",
            color: "#ff8bd4",
            fontWeight: 300,
          }}
        >
          — Forever Yours ❤️
        </motion.h2>
      </motion.div>
    </section>
  );
}