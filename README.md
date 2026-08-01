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
