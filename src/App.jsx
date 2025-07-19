import FaceSeekWidget from "./FaceSeekWidget.jsx";

const REF = import.meta.env.VITE_FACESEEK_REF || "YOURCODE";

export default function App() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem", font: "16px/1.6 system-ui" }}>
      <h1>Is this stock photo what it claims to be?</h1>
      <p>A quick pre-purchase check for AI-generated or recycled stock images.</p>
      <FaceSeekWidget kind="ai" refCode={REF} />
      <p><small>Licence checks still belong with the agency.</small></p>
    </main>
  );
}
