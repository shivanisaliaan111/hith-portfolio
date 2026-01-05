import { useEffect } from "react";

function Loader({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2200); // cinematic timing

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="loader">
      <div className="letterbox top" />
      <div className="letterbox bottom" />

      <div className="loader-text">
        VISUAL STORYTELLING
      </div>
    </div>
  );
}

export default Loader;
