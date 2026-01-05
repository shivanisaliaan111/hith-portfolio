import { useState } from "react";

import video1 from "../assets/video1.mp4";
import video2 from "../assets/video2.mp4";
import video3 from "../assets/video3.mp4";
import video4 from "../assets/video4.mp4";
import video5 from "../assets/video5.mp4";
import video6 from "../assets/video6.mp4";
import video7 from "../assets/video7.mp4";

const videos = [
  video1,
  video2,
  video3,
  video4,
  video5,
  video6,
  video7,
];

function Works() {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <>
      <section id="works" className="section fade section-bg works-section">
        <div className="section-content">
          <h2 className="section-title underline">Selected Works</h2>
          <p className="section-subtitle">
            A glimpse into rhythm, mood, and cinematic storytelling
          </p>

          <div className="works-grid">
            {videos.map((video, index) => (
              <div
                key={index}
                className="work-card"
                onClick={() => setActiveVideo(video)}
              >
                <video
                  src={video}
                  muted
                  loop
                  playsInline
                  autoPlay
                />
                <div className="work-overlay">
                  <span>View Project</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {activeVideo && (
        <div
          className="video-modal"
          onClick={() => setActiveVideo(null)}
        >
          <video
            src={activeVideo}
            controls
            autoPlay
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}

export default Works;
