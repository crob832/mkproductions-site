import React from "react";

export default function MKProductionsSiteV2() {
  // ====== STYLE TOKENS ======
  const COLORS = {
    accent: "#D40000", // CTA red
    gold: "#F5D76E", // softer gold for headings
    ink: "rgba(255,255,255,0.88)",
    inkDim: "rgba(255,255,255,0.7)",
  };
  const RADIUS = "rounded-2xl";
  const SHADOW = "shadow-[0_10px_25px_rgba(0,0,0,.45)]";

  const [videoId, setVideoId] = React.useState(null);
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);

  // ====== PROJECTS (Posters 1080x1350 / 4:5) ======
  const projects = [
    {
      title: "Never Sent",
      poster:
        "https://www.dropbox.com/scl/fi/zxebyni805zjtztjt1hra/Never-Sent-Poster-Design-V2.png?rlkey=tdpy3fkhymit81ebozbhdz4i0&dl=1&raw=1",
      youtubeId: "H6F_WBbV2co",
    },
    {
      title: "Mr & Mrs Desai",
      poster:
        "https://www.dropbox.com/scl/fi/4lxsobayabzicsh7tnf9o/FiINAL-POSTER-DESIGN-Mr-Mrs-Desai-Film.jpg?rlkey=3ot4go6dhkmmzb1hdknm6nka7&dl=1&raw=1",
      youtubeId: "AXN4IM4ydTQ",
    },
  ];

  // ====== EFFECTS ======
  React.useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setVideoId(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    // Lock body scroll when modal is open
    if (videoId) document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [videoId]);

  const scrollToWork = () =>
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });

  // ====== SUBCOMPONENTS ======
  const Poster = ({ p, onOpen }) => {
    const [ready, setReady] = React.useState(false);
    return (
      <div
        className={`group relative cursor-pointer overflow-hidden ${RADIUS} border border-white/10 ${SHADOW}`}
        onClick={onOpen}
        role="button"
        aria-label={`Open ${p.title} video`}
        tabIndex={0}
        onKeyDown={(e) =>
          (e.key === "Enter" || e.key === " ") && onOpen()
        }
      >
        <div className="relative w-full aspect-[4/5] bg-black">
          {!ready && (
            <div className="absolute inset-0 animate-pulse bg-white/5" />
          )}
          <img
            src={p.poster}
            alt={p.title}
            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-[1.03] group-hover:rotate-[.25deg]"
            loading="lazy"
            decoding="async"
            width={1080}
            height={1350}
            onLoad={() => setReady(true)}
            onError={(e) => {
              e.currentTarget.src =
                "https://picsum.photos/1080/1350?random=" + Math.floor(Math.random() * 1000);
            }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition" />
        <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition">
          <span className="text-base font-semibold">{p.title}</span>
        </div>
      </div>
    );
  };

  return (
    <div
      className="bg-black text-white font-sans selection:bg-[#D40000] selection:text-white"
      style={{ "--gold": COLORS.gold }}
    >
      {/* ================= HEADER ================= */}
      <header
        className={`fixed top-0 left-0 w-full z-50 border-b border-white/10 backdrop-blur-md transition ${
          scrolled ? "bg-black/75 shadow-[0_8px_20px_rgba(0,0,0,.5)]" : "bg-black/30"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
          <div className="flex items-center gap-3">
            <img
              src="https://www.dropbox.com/scl/fi/n019du1tfljcbjb3o1tm4/MK-Productions-Final-Logo.webp?rlkey=to5cwyku6tmn0apkoiwei5mze&dl=1&raw=1"
              alt="MK Productions Logo"
              className="w-10 h-10 rounded-full object-cover"
            />
            <span className="font-bold tracking-wider">MK Productions</span>
          </div>

          {/* Desktop nav */}
          <nav className="hidden md:flex gap-8 text-[15px]">
            {["home", "work", "about", "contact"].map((id) => (
              <a
                key={id}
                href={`#${id}`}
                className="relative hover:text-[var(--gold)] after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-[var(--gold)] after:transition-[width]"
              >
                {id === "work" ? "Our Work" : id[0].toUpperCase() + id.slice(1)}
              </a>
            ))}
          </nav>

          {/* Mobile menu (kept minimal) */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden p-2 rounded bg-white/5"
          >
            <span className="sr-only">Toggle menu</span>☰
          </button>

          {/* Subscribe CTA (visible desktop) */}
          <a
            href="https://www.youtube.com/@mkproductions_yt"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex bg-[#D40000] px-4 py-2 rounded hover:bg-[var(--gold)] hover:text-black transition will-change-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Subscribe
          </a>
        </div>
        {menuOpen && (
          <div className="md:hidden border-t border-white/10 bg-black/90">
            <div className="max-w-7xl mx-auto px-4 py-3 grid gap-3 text-lg">
              <a onClick={() => setMenuOpen(false)} href="#home">
                Home
              </a>
              <a onClick={() => setMenuOpen(false)} href="#work">
                Our Work
              </a>
              <a onClick={() => setMenuOpen(false)} href="#about">
                About
              </a>
              <a onClick={() => setMenuOpen(false)} href="#contact">
                Contact
              </a>
            </div>
          </div>
        )}
      </header>

      {/* ================= HERO ================= */}
      <section id="home" className="relative h-screen flex items-center justify-center">
        {/* Background image */}
        <img
          src="https://www.dropbox.com/scl/fi/kspsh6pl5la0378a32ykf/Looking-through-a-camera-viewfinder-the-scene-reveals-a-mountain-range-at-sunset-with-golden-light-washing-over-the-peaks-1024x574.png?rlkey=phn7xj5tno5jv815jrymbwhfi&dl=1&raw=1"
          alt="Cinematic landscape"
          className="absolute inset-0 w-full h-full object-cover opacity-40 blur-[1px]"
        />
        {/* gradient + vignette */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(80%_60%_at_50%_40%,rgba(0,0,0,.0),rgba(0,0,0,.65))] before:content-[''] before:absolute before:inset-0 before:bg-gradient-to-b before:from-black/50 before:via-transparent before:to-black/70" />

        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            Young Dreamers. <span className="text-[var(--gold)]">Real Stories.</span> Cinematic Magic.
          </h1>
          <button
            onClick={scrollToWork}
            className="bg-[#D40000] px-8 py-3 rounded text-lg hover:bg-[var(--gold)] hover:text-black transition will-change-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Explore Our Films
          </button>
          <div className="mt-10 text-white/70 text-sm animate-bounce">Scroll</div>
        </div>
      </section>

      {/* ================= WORK ================= */}
      <section id="work" className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-extrabold tracking-wide text-[var(--gold)] mb-12 text-center">
          Our Work
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((p, idx) => (
            <Poster key={idx} p={p} onOpen={() => setVideoId(p.youtubeId)} />
          ))}
        </div>
        <div className="text-center mt-12">
          <a
            href="https://www.youtube.com/@mkproductions_yt"
            target="_blank"
            rel="noreferrer"
            className="inline-flex bg-[#D40000] px-8 py-3 rounded hover:bg-[var(--gold)] hover:text-black transition will-change-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            See More on YouTube
          </a>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="bg-black/90 py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <div>
            <h2 className="text-4xl font-extrabold text-[var(--gold)] mb-4">Stories That Entertain.</h2>
            <p className="leading-relaxed text-white/90 mb-6">
              We are a team of young passionate storytellers bringing unique short films, mockumentaries, and creative projects to life. From cinematic storytelling to fun promotional content, we aim to entertain, inspire, and experiment with filmmaking. Subscribe and be part of our storytelling journey!
            </p>

            <h3 className="text-2xl font-bold text-[var(--gold)] mb-3">Meet the Co-Founders</h3>
            <ul className="space-y-5 text-[15px] leading-relaxed text-white/85">
              <li>
                <span className="inline-flex items-center gap-2 text-white">
                  <span className="px-2 py-0.5 text-xs rounded-full bg-white/10 border border-white/10">Writer • Director</span>
                  <strong>Rahul Nair</strong>
                </span>
                <p className="mt-1">Story-first thinker crafting intricate narratives and memorable characters.</p>
              </li>
              <li>
                <span className="inline-flex items-center gap-2 text-white">
                  <span className="px-2 py-0.5 text-xs rounded-full bg-white/10 border border-white/10">Director • Editor</span>
                  <strong>Mathesh Kishore</strong>
                </span>
                <p className="mt-1">Visual architect obsessed with composition, pacing, and polished finishing.</p>
              </li>
            </ul>
          </div>
          <img
            src="https://www.dropbox.com/scl/fi/xr7q8t6d6yh764g8z0q49/WhatsApp-Image-2025-08-10-at-1.44.24-AM.jpeg?rlkey=7coklz1f3rd9lt1zzmcz3qvqo&raw=1"
            alt="Rahul Nair & Mathesh Kishore"
            className={`w-full object-cover ${RADIUS} ${SHADOW}`}
          />
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact" className="max-w-7xl mx-auto px-6 py-24">
        <h2 className="text-4xl font-extrabold text-[var(--gold)] mb-8 text-center">Let's Create Together</h2>
        <form
          className="max-w-2xl mx-auto grid gap-6"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thanks! We'll get back to you.");
          }}
        >
          <label className="grid gap-2">
            <span className="text-sm text-white/70">Name</span>
            <input
              type="text"
              placeholder="Your name"
              className="p-3 rounded bg-black/70 border border-white/15 focus:outline-none focus:ring-2 focus:ring-[var(--gold)]"
              required
            />
          </label>
          <label className="grid gap-2">
            <span className="text-sm text-white/70">Email</span>
            <input
              type="email"
              placeholder="you@example.com"
              className="p-3 rounded bg-black/70 border border-white/15 focus:outline-none focus:ring-2 focus:ring-[var(--gold)]"
              required
            />
          </label>
          <label className="grid gap-2">
            <span className="text-sm text-white/70">Message</span>
            <textarea
              placeholder="Tell us about your project"
              rows={5}
              className="p-3 rounded bg-black/70 border border-white/15 focus:outline-none focus:ring-2 focus:ring-[var(--gold)]"
              required
            />
          </label>
          <button
            type="submit"
            className="bg-[#D40000] px-8 py-3 rounded hover:bg-[var(--gold)] hover:text-black transition will-change-transform hover:-translate-y-0.5 active:translate-y-0"
          >
            Send
          </button>
        </form>
        <div className="flex justify-center gap-8 mt-10 text-white/80">
          <a
            href="https://www.instagram.com/mk_pr0ductions/?hl=en"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[var(--gold)]"
          >
            Instagram
          </a>
          <a
            href="https://www.youtube.com/@mkproductions_yt"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[var(--gold)]"
          >
            YouTube
          </a>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-black py-8 text-center border-t border-white/10">
        <img
          src="https://www.dropbox.com/scl/fi/n019du1tfljcbjb3o1tm4/MK-Productions-Final-Logo.webp?rlkey=to5cwyku6tmn0apkoiwei5mze&dl=1&raw=1"
          alt="MK Productions"
          className="w-10 h-10 rounded-full mx-auto mb-3"
        />
        <nav className="flex gap-8 justify-center text-white/80 mb-2">
          <a href="#home" className="hover:text-[var(--gold)]">
            Home
          </a>
          <a href="#work" className="hover:text-[var(--gold)]">
            Our Work
          </a>
          <a href="#about" className="hover:text-[var(--gold)]">
            About
          </a>
          <a href="#contact" className="hover:text-[var(--gold)]">
            Contact
          </a>
        </nav>
        <p className="text-white/60">© MK Productions 2025</p>
      </footer>

      {/* ================= VIDEO MODAL ================= */}
      {videoId && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          onClick={(e) => e.target === e.currentTarget && setVideoId(null)}
        >
          <div className="relative w-full max-w-5xl aspect-video">
            <iframe
              title="MK Productions video"
              className="absolute inset-0 w-full h-full rounded-lg"
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
            <button
              onClick={() => setVideoId(null)}
              className="absolute -top-12 right-0 bg-[#D40000] px-3 py-2 rounded hover:bg-[var(--gold)] hover:text-black"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
