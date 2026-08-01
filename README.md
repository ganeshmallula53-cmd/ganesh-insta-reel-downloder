<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content="Ganesh AI Insta Downloader - Save and organize your Instagram Reel links." />
  <title>Ganesh AI Insta Downloader</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <div class="background-orb orb-one"></div>
  <div class="background-orb orb-two"></div>
  <div class="background-orb orb-three"></div>
  

  <header class="topbar">
    <a class="brand" href="#">
      <span class="brand-icon">✦</span>
      <span>Ganesh <strong>AI</strong></span>
    </a>
    <span class="secure-badge">● Secure workspace</span>
  </header>

  <main class="container">
    <section class="hero">
      <div class="eyebrow"><span></span> SMART REEL WORKSPACE</div>
      <h1>Save your favorite<br /><em>Instagram Reels.</em></h1>
      <p class="hero-text">
        Paste a public Instagram Reel link to organize your content and unlock
        creative AI tools in one beautiful workspace.
      </p>

   <div class="download-card">
        <div class="card-heading">
          <div>
            <h2>Download a Reel</h2>
            <p>Paste your Instagram Reel link below</p>
          </div>
          <span class="reel-symbol">▶</span>
        </div>

  <form id="downloadForm">
          <label for="reelUrl">Instagram Reel URL</label>
          <div class="input-row">
            <input
              id="reelUrl"
              type="url"
              placeholder="https://www.instagram.com/reel/..."
              autocomplete="url"
              required
            />
            <button type="submit" id="downloadButton">
              <span>Download</span>
              <span class="button-arrow">↓</span>
            </button>
          </div>
        </form>

   <div id="statusBox" class="status-box" aria-live="polite">
          <span class="status-dot"></span>
          <span id="statusText">Ready when you are. Paste a public Reel link.</span>
        </div>

   <p class="privacy-note">✓ Links are processed securely &nbsp;•&nbsp; Please download only content you have permission to use.</p>
      </div>
    </section>

  <section class="feature-grid" aria-label="AI features">
      <article class="feature-card">
        <div class="feature-icon purple">✦</div>
        <h3>AI Caption Studio</h3>
        <p>Generate engaging captions for your Reel with a single click.</p>
        <button class="tool-button" data-tool="caption">Try caption ideas <span>→</span></button>
      </article>

  <article class="feature-card">
        <div class="feature-icon pink">#</div>
        <h3>Smart Hashtags</h3>
        <p>Discover relevant hashtag ideas to improve content reach.</p>
        <button class="tool-button" data-tool="hashtags">Find hashtags <span>→</span></button>
      </article>

   <article class="feature-card">
        <div class="feature-icon orange">✧</div>
        <h3>Content Assistant</h3>
        <p>Get creative hooks and ideas for your next short video.</p>
        <button class="tool-button" data-tool="ideas">Create ideas <span>→</span></button>
      </article>
    </section>

   <section id="aiOutput" class="ai-output hidden" aria-live="polite">
      <div class="output-heading">
        <span class="feature-icon purple">✦</span>
        <div>
          <h2>AI Suggestions</h2>
          <p id="outputLabel">Creative suggestions for your content</p>
        </div>
        <button id="closeOutput" class="close-button" aria-label="Close suggestions">×</button>
      </div>
      <div id="outputContent"></div>
    </section>

   <section class="how-it-works">
    <div class="section-label">HOW IT WORKS</div>
      <div class="steps">
        <div class="step"><span>01</span><div><h3>Copy your link</h3><p>Use Instagram's Share option and copy the Reel link.</p></div></div>
        <div class="step"><span>02</span><div><h3>Paste it here</h3><p>Add the public link to the download box above.</p></div></div>
        <div class="step"><span>03</span><div><h3>Save & create</h3><p>Save your media through a connected service and use the AI tools.</p></div></div>
      </div>
    </section>
  </main>

  <footer>
    <span>© 2025 Ganesh AI Insta Downloader</span>
    <span>Built for creators with <b>♥</b></span>
  </footer>

  <script src="script.js"></script>
</body>
</html>

const form = document.getElementById("downloadForm");
const urlInput = document.getElementById("reelUrl");
const statusBox = document.getElementById("statusBox");
const statusText = document.getElementById("statusText");
const downloadButton = document.getElementById("downloadButton");
const aiOutput = document.getElementById("aiOutput");
const outputContent = document.getElementById("outputContent");
const outputLabel = document.getElementById("outputLabel");
const closeOutput = document.getElementById("closeOutput");

function setStatus(message, type = "ready") {
  statusText.textContent = message;
  statusBox.className =`status-box ${type}`;
}

function isInstagramReelUrl(value) {
  try {
    const url = new URL(value);

  return (
      (url.hostname === "instagram.com" ||
        url.hostname.endsWith(".instagram.com")) &&
      url.pathname.toLowerCase().includes("/reel/")
    );
  } catch {
    return false;
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const reelUrl = urlInput.value.trim();

  if (!isInstagramReelUrl(reelUrl)) {
    setStatus("Please enter a valid public Instagram Reel URL.", "error");
    urlInput.focus();
    return;
  }

  downloadButton.disabled = true;
  downloadButton.querySelector("span").textContent = "Checking...";
  setStatus("Checking your Reel link...", "loading");

  setTimeout(() => {
    setStatus(
      "Link accepted. Connect a compliant backend/API to fetch and save the media.",
      "ready"
    );

  downloadButton.disabled = false;
    downloadButton.querySelector("span").textContent = "Download";
  }, 1200);
});

const suggestions = {
  caption: {
    title: "Caption ideas",
    items: [
      "Small moments, big memories ✨ Save this one for later.",
      "POV: you found your next favorite Reel 🎬",
      "Create more. Share more. Inspire more. 🚀"
    ]
  },
  hashtags: {
    title: "Smart hashtag ideas",
    items: [
      "#reels #reelsinstagram #explorepage #viralreels",
      "#contentcreator #creativecontent #dailyinspiration",
      "#trendingreels #instagood #videooftheday"
    ]
  },
  ideas: {
    title: "Content ideas",
    items: [
      "Start with a surprising question in the first 2 seconds.",
      "Show a quick before-and-after transformation.",
      "Use a three-step tutorial with bold on-screen text."
    ]
  }
};

document.querySelectorAll("[data-tool]").forEach((button) => {
  button.addEventListener("click", () => {
    const tool = suggestions[button.dataset.tool];

   outputLabel.textContent = tool.title;
    outputContent.innerHTML = tool.items
      .map((item) => `<div class="suggestion">${item}</div>`)
      .join("");
  aiOutput.classList.remove("hidden");
    aiOutput.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  });
});

closeOutput.addEventListener("click", () => {
  aiOutput.classList.add("hidden");
});

/* Add scroll animation classes */
const revealElements = [
  document.querySelector(".hero"),
  document.querySelector(".download-card"),
  ...document.querySelectorAll(".feature-card"),
  document.querySelector(".ai-output"),
  document.querySelector(".how-it-works"),
  ...document.querySelectorAll(".step"),
  document.querySelector("footer")
].filter(Boolean);

revealElements.forEach((element, index) => {
  element.classList.add("reveal");

  if (index % 3 === 1) {
    element.classList.add("reveal-delay-1");
  }

  if (index % 3 === 2) {
    element.classList.add("reveal-delay-2");
  }
});

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

  entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.14,
    rootMargin: "0px 0px -45px 0px"
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

:root {
  --text: #f8f7ff;
  --muted: #a8a5bb;
  --panel: rgba(20, 17, 42, 0.72);
  --border: rgba(255, 255, 255, 0.13);
}

* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  min-width: 320px;
  color: var(--text);
  background: #0d0b1d;
  font-family: "Inter", sans-serif;
  overflow-x: hidden;
}

body::before {
  position: fixed;
  inset: 0;
  z-index: -3;
  content: "";
  background: linear-gradient(120deg, #100d28, #251144, #11102f, #321327, #0c1731);
  background-size: 400% 400%;
  animation: gradientMove 18s ease infinite;
}

body::after {
  position: fixed;
  inset: 0;
  z-index: -1;
  pointer-events: none;
  content: "";
  opacity: 0.25;
  background-image: radial-gradient(rgba(255,255,255,.5) .7px, transparent .7px);
  background-size: 25px 25px;
}

.background-orb {
  position: fixed;
  z-index: -2;
  width: 330px;
  height: 330px;
  border-radius: 50%;
  filter: blur(80px);
  opacity: .45;
  pointer-events: none;
}

.orb-one {
  top: 8%;
  left: -100px;
  background: #7d43ff;
  animation: floatOne 12s ease-in-out infinite alternate;
}

.orb-two {
  top: 45%;
  right: -100px;
  background: #ed2d9a;
  animation: floatTwo 15s ease-in-out infinite alternate;
}

.orb-three {
  bottom: -120px;
  left: 35%;
  background: #ff873e;
  animation: floatThree 14s ease-in-out infinite alternate;
}

.topbar {
  width: min(1120px, calc(100% - 40px));
  margin: auto;
  padding: 28px 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--text);
  font-size: 19px;
  font-weight: 700;
  text-decoration: none;
  letter-spacing: -.4px;
}

.brand strong {
  color: #c19eff;
}

.brand-icon {
  display: grid;
  width: 31px;
  height: 31px;
  place-items: center;
  border-radius: 10px;
  color: white;
  background: linear-gradient(135deg, #7c4dff, #ed4dba);
  box-shadow: 0 0 22px rgba(156, 93, 255, .5);
}

.secure-badge {
  color: #bdb9ce;
  font-size: 12px;
}

.secure-badge::first-letter {
  color: #6dffa9;
}

.container {
  width: min(1120px, calc(100% - 40px));
  margin: auto;
}

.hero {
  max-width: 760px;
  margin: 64px auto 70px;
  text-align: center;
}

.eyebrow,
.section-label {
  color: #bba6ff;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 2.4px;
}

.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 9px 14px;
  border: 1px solid rgba(184, 146, 255, .28);
  border-radius: 40px;
  background: rgba(136, 88, 255, .1);
}

.eyebrow span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #7effb2;
  box-shadow: 0 0 10px #7effb2;
}

h1 {
  margin: 24px 0 18px;
  font-size: clamp(42px, 7vw, 72px);
  line-height: 1.06;
  letter-spacing: -3.5px;
}

h1 em {
  color: #b99aff;
  font-style: normal;
}

.hero-text {
  max-width: 590px;
  margin: auto;
  color: var(--muted);
  font-size: 15px;
  line-height: 1.7;
}

.download-card,
.feature-card,
.ai-output,
.how-it-works {
  border: 1px solid var(--border);
  background: var(--panel);
  box-shadow: 0 24px 80px rgba(0, 0, 0, .22);
  backdrop-filter: blur(20px);
}

.download-card {
  margin-top: 38px;
  padding: 26px;
  border-radius: 22px;
  text-align: left;
}

.card-heading,
.output-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card-heading h2,
.output-heading h2 {
  margin: 0 0 5px;
  font-size: 17px;
}

.card-heading p,
.output-heading p {
  margin: 0;
  color: var(--muted);
  font-size: 12px;
}

.reel-symbol,
.feature-icon {
  display: grid;
  place-items: center;
  border-radius: 12px;
  font-weight: 800;
}

.reel-symbol {
  width: 38px;
  height: 38px;
  color: #d2bfff;
  background: rgba(142, 90, 255, .18);
}

label {
  display: block;
  margin: 25px 0 9px;
  color: #c6c2d5;
  font-size: 12px;
  font-weight: 600;
}

.input-row {
  display: flex;
  gap: 10px;
}

input {
  min-width: 0;
  flex: 1;
  padding: 15px 16px;
  color: white;
  border: 1px solid rgba(255,255,255,.15);
  border-radius: 11px;
  outline: none;
  background: rgba(0,0,0,.2);
  font: inherit;
  font-size: 13px;
}

input:focus {
  border-color: #9f75ff;
  box-shadow: 0 0 0 3px rgba(159,117,255,.12);
}

button {
  border: 0;
  cursor: pointer;
  font: inherit;
}

#downloadButton {
  display: flex;
  align-items: center;
  gap: 17px;
  padding: 0 19px;
  color: white;
  border-radius: 11px;
  background: linear-gradient(135deg, #8852f5, #b856c9);
  font-size: 13px;
  font-weight: 700;
  transition: transform .2s, box-shadow .2s;
}

#downloadButton:hover {
  transform: translateY(-2px);
  box-shadow: 0 9px 25px rgba(159, 83, 234, .35);
}

#downloadButton:disabled {
  cursor: wait;
  opacity: .7;
}

.button-arrow {
  font-size: 20px;
}

.status-box {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-top: 14px;
  color: #a9a5ba;
  font-size: 11px;
}

.status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: #78f9ac;
  box-shadow: 0 0 9px #78f9ac;
}

.status-box.error .status-dot {
  background: #ff718e;
  box-shadow: 0 0 9px #ff718e;
}

.privacy-note {
  margin: 22px 0 0;
  color: #777389;
  font-size: 10px;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
}

.feature-card {
  padding: 22px;
  border-radius: 17px;
}

.feature-icon {
  width: 35px;
  height: 35px;
  margin-bottom: 18px;
  font-size: 17px;
}

.purple { color: #c1a4ff; background: rgba(145, 91, 255, .18); }
.pink { color: #ff92d3; background: rgba(246, 83, 185, .15); }
.orange { color: #ffb783; background: rgba(255, 155, 88, .16); }

.feature-card h3 {
  margin: 0 0 9px;
  font-size: 14px;
}

.feature-card p {
  min-height: 38px;
  margin: 0 0 21px;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.55;
}

.tool-button {
  padding: 0;
  color: #bba0ff;
  background: transparent;
  font-size: 11px;
  font-weight: 700;
}

.tool-button span {
  margin-left: 7px;
  font-size: 16px;
}

.ai-output {
  margin-top: 18px;
  padding: 22px;
  border-radius: 17px;
}

.output-heading {
  justify-content: flex-start;
  gap: 13px;
}

.output-heading .feature-icon {
  flex: 0 0 auto;
  margin: 0;
}

.close-button {
  margin-left: auto;
  color: #aaa5bd;
  background: transparent;
  font-size: 23px;
}

#outputContent {
  display: grid;
  gap: 9px;
  margin-top: 18px;
}

.suggestion {
  padding: 13px 15px;
  color: #d5d1e2;
  border: 1px solid rgba(255,255,255,.08);
  border-radius: 10px;
  background: rgba(255,255,255,.04);
  font-size: 13px;
  line-height: 1.5;
}

.hidden {
  display: none;
}

/* Scroll reveal animation */
.reveal {
  opacity: 0;
  transform: translateY(45px) scale(.97);
  transition:
    opacity .8s ease,
    transform .8s cubic-bezier(.2, .8, .2, 1);
  will-change: opacity, transform;
}

.reveal.visible {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.reveal-delay-1 {
  transition-delay: .12s;
}

.reveal-delay-2 {
  transition-delay: .24s;
}

.reveal-delay-3 {
  transition-delay: .36s;
}

.feature-card {
  transition:
    transform .35s ease,
    border-color .35s ease,
    box-shadow .35s ease;
}

.feature-card:hover {
  transform: translateY(-8px);
  border-color: rgba(186, 147, 255, .4);
  box-shadow: 0 28px 70px rgba(0, 0, 0, .35);
}

.how-it-works {
  margin: 70px 0 25px;
  padding: 26px;
  border-radius: 18px;
}

.steps {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  margin-top: 24px;
}

.step {
  display: flex;
  gap: 13px;
}

.step > span {
  color: #a77dff;
  font-size: 12px;
  font-weight: 800;
}

.step h3 {
  margin: 0 0 7px;
  font-size: 13px;
}

.step p {
  margin: 0;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.5;
}

footer {
  width: min(1120px, calc(100% - 40px));
  margin: auto;
  padding: 24px 0 35px;
  display: flex;
  justify-content: space-between;
  color: #777389;
  font-size: 11px;
}

footer b {
  color: #f276b8;
}

@keyframes gradientMove {
  0%, 100% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
}

@keyframes floatOne {
  to { transform: translate(180px, 90px) scale(1.2); }
}

@keyframes floatTwo {
  to { transform: translate(-160px, -80px) scale(.8); }
}

@keyframes floatThree {
  to { transform: translate(80px, -90px) scale(1.15); }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    animation-duration: .01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .01ms !important;
  }

  .reveal {
    opacity: 1;
    transform: none;
  }
}

@media (max-width: 700px) {
  .topbar {
    padding-top: 20px;
  }

  .secure-badge {
    display: none;
  }

  .hero {
    margin-top: 48px;
  }

  h1 {
    letter-spacing: -2px;
  }

  .download-card {
    padding: 20px;
  }

  .input-row,
  .feature-grid,
  .steps {
    grid-template-columns: 1fr;
    display: grid;
  }

  #downloadButton {
    justify-content: center;
    min-height: 50px;
  }

  .feature-card p {
    min-height: auto;
  }

  footer {
    gap: 10px;
    flex-direction: column;
  }
}
