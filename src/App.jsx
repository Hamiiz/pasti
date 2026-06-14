import { useState } from "react";

const PASTI_IMG = "data:image/png;base64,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";

const recipes = [
  { step: 1, title: "Mix the Dough", desc: "Combine flour, sugar, yeast, and warm water. Knead until smooth, then let it rest for 30 minutes." },
  { step: 2, title: "Shape the Balls", desc: "Pinch off small pieces of dough and roll them into round balls with your hands." },
  { step: 3, title: "Fry Until Golden", desc: "Drop the balls into hot oil and fry, turning often, until deep golden brown on all sides." },
  { step: 4, title: "Drain & Serve", desc: "Remove from oil, drain on paper towels, and enjoy warm — optionally dusted with sugar!" },
];

const facts = [
  "Pasti are popular street food in Ethiopia 🇪🇹",
  "They are best eaten fresh and warm",
  "The name 'pasti' comes from the word pastry",
  "They have a slightly crispy outside and soft inside",
  "Families often make pasti together for celebrations",
];

export default function App() {
  const [count, setCount] = useState(0);
  const [activeStep, setActiveStep] = useState(null);
  const [factIndex, setFactIndex] = useState(0);
  const [liked, setLiked] = useState(false);

  const nextFact = () => setFactIndex((prev) => (prev + 1) % facts.length);

  return (
    <div style={{ fontFamily: "Georgia, serif", background: "#FDF6EC", minHeight: "100vh", color: "#2B1A0E" }}>

      <div style={{
        position: "relative",
        height: 380,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
      }}>
        <img
          src={PASTI_IMG}
          alt=""
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "blur(6px) brightness(0.55)",
            transform: "scale(1.05)",
          }}
        />
        <div style={{ position: "relative", zIndex: 1, color: "#FDF6EC", padding: "0 24px" }}>
          <h1 style={{ fontSize: 64, margin: 0, fontWeight: "bold", letterSpacing: "-2px", textShadow: "0 3px 16px rgba(0,0,0,0.6)" }}>
            Pasti
          </h1>
          <p style={{ fontSize: 20, marginTop: 14, fontStyle: "italic", fontFamily: "sans-serif", textShadow: "0 2px 8px rgba(0,0,0,0.7)" }}>
            Ethiopian golden fried dough — crispy outside, pillowy inside.
          </p>
        </div>
      </div>

      <section style={{ maxWidth: 680, margin: "0 auto", padding: "48px 24px 0" }}>
        <h2 style={{ fontSize: 28, borderBottom: "3px solid #C4662A", paddingBottom: 8, display: "inline-block" }}>
          What is Pasti?
        </h2>
        <p style={{ fontSize: 17, lineHeight: 1.8, marginTop: 16, fontFamily: "sans-serif", color: "#3D2210" }}>
          Pasti are small, round fried dough balls that are crispy on the outside and soft on the inside.
          They are a beloved Ethiopian street food and snack, often enjoyed fresh from the fryer. Made from
          a simple yeasted dough, they are deep-fried to a deep golden brown and can be eaten plain or
          dusted with a little sugar.
        </p>
      </section>

      <section style={{ maxWidth: 680, margin: "0 auto", padding: "36px 24px 0" }}>
        <h2 style={{ fontSize: 28, borderBottom: "3px solid #C4662A", paddingBottom: 8, display: "inline-block" }}>
          Did You Know?
        </h2>
        <div style={{
          background: "#FFF4D6",
          border: "2px solid #F5C842",
          borderRadius: 12,
          padding: "20px 24px",
          marginTop: 16,
          fontFamily: "sans-serif",
          fontSize: 17,
          lineHeight: 1.7,
          minHeight: 60,
        }}>
          {facts[factIndex]}
        </div>
        <button
          onClick={nextFact}
          style={{
            marginTop: 12,
            background: "#C4662A",
            color: "#FDF6EC",
            border: "none",
            borderRadius: 8,
            padding: "10px 22px",
            fontSize: 15,
            fontFamily: "sans-serif",
            cursor: "pointer",
          }}
        >
          Next Fact →
        </button>
        <p style={{ fontFamily: "sans-serif", fontSize: 13, color: "#888", marginTop: 6 }}>
        </p>
      </section>

      <section style={{ maxWidth: 680, margin: "0 auto", padding: "36px 24px 0" }}>
        <h2 style={{ fontSize: 28, borderBottom: "3px solid #C4662A", paddingBottom: 8, display: "inline-block" }}>
          How to Make Pasti
        </h2>
        <p style={{ fontFamily: "sans-serif", fontSize: 14, color: "#888", marginTop: 4 }}>
          Click a step to expand it.
        </p>
        <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 10 }}>
          {recipes.map((r) => (
            <div
              key={r.step}
              onClick={() => setActiveStep(activeStep === r.step ? null : r.step)}
              style={{
                border: `2px solid ${activeStep === r.step ? "#C4662A" : "#E8C99A"}`,
                borderRadius: 10,
                padding: "14px 18px",
                cursor: "pointer",
                background: activeStep === r.step ? "#FFF4D6" : "#FFF",
                transition: "all 0.2s",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontWeight: "bold", fontSize: 17 }}>
                  Step {r.step}: {r.title}
                </span>
                <span style={{ fontSize: 20 }}>{activeStep === r.step ? "▲" : "▼"}</span>
              </div>
              {activeStep === r.step && (
                <p style={{ margin: "10px 0 0", fontFamily: "sans-serif", fontSize: 15, lineHeight: 1.7, color: "#3D2210" }}>
                  {r.desc}
                </p>
              )}
            </div>
          ))}
        </div>
        <p style={{ fontFamily: "sans-serif", fontSize: 13, color: "#888", marginTop: 8 }}>
        </p>
      </section>

      <section style={{ maxWidth: 680, margin: "0 auto", padding: "36px 24px 0" }}>
        <h2 style={{ fontSize: 28, borderBottom: "3px solid #C4662A", paddingBottom: 8, display: "inline-block" }}>
          How Many Would You Like?
        </h2>
        <div style={{
          marginTop: 20,
          display: "flex",
          alignItems: "center",
          gap: 20,
          flexWrap: "wrap",
        }}>
          <button
            onClick={() => setCount((c) => Math.max(0, c - 1))}
            style={{
              width: 48, height: 48, borderRadius: "50%",
              background: "#E8C99A", border: "none",
              fontSize: 24, cursor: "pointer", fontWeight: "bold",
            }}
          >−</button>
          <span style={{ fontSize: 48, fontWeight: "bold", color: "#C4662A", minWidth: 60, textAlign: "center" }}>
            {count}
          </span>
          <button
            onClick={() => setCount((c) => c + 1)}
            style={{
              width: 48, height: 48, borderRadius: "50%",
              background: "#C4662A", border: "none",
              fontSize: 24, cursor: "pointer", color: "#FDF6EC", fontWeight: "bold",
            }}
          >+</button>
          <span style={{ fontFamily: "sans-serif", fontSize: 16, color: "#3D2210" }}>
            {count === 0 ? "Choose how many pasti!" : `${count} pasti — ${count >= 10 ? "🎉 that's a feast!" : count >= 5 ? "nice choice!" : "a good snack!"}`}
          </span>
        </div>
        <p style={{ fontFamily: "sans-serif", fontSize: 13, color: "#888", marginTop: 10 }}>
        </p>
      </section>

      <section style={{ maxWidth: 680, margin: "0 auto", padding: "36px 24px 48px" }}>
        <h2 style={{ fontSize: 28, borderBottom: "3px solid #C4662A", paddingBottom: 8, display: "inline-block" }}>
          Do You Like Pasti?
        </h2>
        <div style={{ marginTop: 20 }}>
          <button
            onClick={() => setLiked((l) => !l)}
            style={{
              background: liked ? "#C4662A" : "#FFF",
              color: liked ? "#FDF6EC" : "#C4662A",
              border: "2px solid #C4662A",
              borderRadius: 10,
              padding: "12px 28px",
              fontSize: 18,
              fontFamily: "sans-serif",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            {liked ? "❤️ I love pasti!" : "🤍 Click if you love pasti"}
          </button>
          {liked && (
            <p style={{ fontFamily: "sans-serif", fontSize: 16, marginTop: 12, color: "#C4662A" }}>
              Great taste! Pasti is truly one of the best breakfasts around. 🍩
            </p>
          )}
        </div>
        <p style={{ fontFamily: "sans-serif", fontSize: 13, color: "#888", marginTop: 10 }}>
        </p>
      </section>

      <footer style={{
        background: "#2B1A0E",
        color: "#E8C99A",
        textAlign: "center",
        padding: "24px",
        fontFamily: "sans-serif",
        fontSize: 14,
      }}>
        Made with love in the Ethiopian Streetz!
      </footer>

    </div>
  );
}
