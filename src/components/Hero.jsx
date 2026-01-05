import { useState } from "react";

function Hero() {
  const [loaded, setLoaded] = useState(false);

  return (
    <section className={`hero ${loaded ? "loaded" : ""}`}>
      <video
        className="hero-bg-video"
        src="/hero-video.mp4"
        autoPlay
        muted
        loop
        playsInline
        onCanPlay={() => setLoaded(true)}
      />

      <div className="hero-content">
        <h1 className="hero-title">Visual Storytelling</h1>
        <p className="hero-subtitle">
          Cinematic edits & creative video direction
        </p>
      </div>
    </section>
  );
}

export default Hero;

