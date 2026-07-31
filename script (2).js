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
  statusBox.className = `status-box ${type}`;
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