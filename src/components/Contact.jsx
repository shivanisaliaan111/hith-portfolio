function Contact() {
  return (
    <section id="contact" className="contact-footer">
      {/* BACKGROUND VIDEO */}
      <video
        className="contact-bg-video"
        src="/contact-bg.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      {/* CONTENT */}
      <div className="contact-inner">
        <h2 className="contact-title">Let’s Work Together</h2>

        <p className="contact-line">
          <a href="mailto:poojaryhithesh2@gmail.com">
            poojaryhithesh2@gmail.com
          </a>
        </p>

        <p className="contact-line">
          <a
            href="https://www.instagram.com/hitheshpoojaryy/"
            target="_blank"
            rel="noopener noreferrer"
          >
            @hitheshpoojaryy
          </a>
        </p>

        {/* QR CODE */}
        <img
          src="/qr.jpeg"
          alt="Instagram QR"
          className="qr-image"
          onClick={() =>
            window.open(
              "https://www.instagram.com/hitheshpoojaryy/",
              "_blank"
            )
          }
        />

        <p className="contact-credit">
          © 2026 • Cinematic Video Editor
        </p>
      </div>
    </section>
  );
}

export default Contact;








