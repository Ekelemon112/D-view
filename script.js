// Stores the two public lectures shown across the site.
const lectures = [
  {
    title: "Sex Education",
    category: "sex-education",
    subject: "Health and Safety",
    duration: "5 sections",
    format: "Video, PDF, and audio ready",
    description:
      "Respectful lessons on puberty, body changes, consent, boundaries, hygiene, and responsible choices.",
    image: "https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=900&q=80",
    action: "Open Lecture",
    url: "sex-education.html",
    notes:
      "This lecture introduces body awareness, consent, personal boundaries, hygiene, and how to seek trusted adult or health guidance.",
    outcomes: ["Body awareness", "Consent", "Personal safety"]
  },
  {
    title: "Self Development",
    category: "self-development",
    subject: "Personal Growth",
    duration: "5 sections",
    format: "Video, PDF, and audio ready",
    description:
      "Build confidence, self-awareness, emotional control, good habits, and a stronger sense of direction.",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
    action: "Open Lecture",
    url: "self-development.html",
    notes:
      "This lecture covers self-awareness, confidence, habit building, goal setting, and learning from mistakes.",
    outcomes: ["Confidence", "Goal setting", "Communication"]
  }
];

// Stores blog card content rendered on the blog page.
const posts = [
  {
    title: "Why Consent Should Be Taught Clearly",
    excerpt:
      "A simple guide to respect, boundaries, pressure, and the importance of clear communication.",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Building Confidence One Habit at a Time",
    excerpt:
      "Self development becomes easier when learners start with small, repeatable actions.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "How D-View Chooses Lecture Topics",
    excerpt:
      "The platform focuses on sex education and self development so every lesson stays practical.",
    image: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=900&q=80"
  }
];

// Provides starter feedback until learners submit their own responses.
const starterFeedback = [
  {
    name: "Amina",
    course: "Sex Education",
    rating: 5,
    thoughts: "The boundaries section was clear and respectful."
  },
  {
    name: "Daniel",
    course: "Self Development",
    rating: 4,
    thoughts: "The goal-setting advice is practical and easy to use."
  }
];

// Collects shared page elements used by different pages.
const courseGrid = document.querySelector("#courseGrid");
const blogGrid = document.querySelector("#blogGrid");
const courseName = document.querySelector("#courseName");
const feedbackFeed = document.querySelector("#feedbackFeed");
const feedbackForm = document.querySelector("#feedbackForm");
const summaryForm = document.querySelector("#summaryForm");
const summaryInput = document.querySelector("#summaryInput");
const summaryOutput = document.querySelector("#summaryOutput");
const contactForm = document.querySelector("#contactForm");
const contactOutput = document.querySelector("#contactOutput");
const materialList = document.querySelector("#materialList");
const adminLogin = document.querySelector("#adminLogin");
const adminLoginOutput = document.querySelector("#adminLoginOutput");
const adminPanel = document.querySelector("#adminPanel");
const adminOutput = document.querySelector("#adminOutput");
const adminMaterialPreview = document.querySelector("#adminMaterialPreview");
const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.querySelector("#primaryNav");
const setupAuthenticator = document.querySelector("#setupAuthenticator");

// Provides fallback lecture materials before an admin uploads new links.
const defaultMaterials = {
  "sex-education": [
    {
      title: "Sex Education Intro Pack",
      type: "Notes",
      url: "sex-education.html",
      description:
        "A starter material covering puberty, body awareness, consent, personal boundaries, hygiene, and trusted support."
    }
  ],
  "self-development": [
    {
      title: "Self Development Intro Pack",
      type: "Notes",
      url: "self-development.html",
      description:
        "A starter material covering confidence, self-awareness, habits, goal setting, emotional control, and communication."
    }
  ]
};

// Shows the blurred loading overlay before page navigation.
function showSiteLoader() {
  let loader = document.querySelector(".site-loader");

  if (!loader) {
    loader = document.createElement("div");
    loader.className = "site-loader";
    loader.setAttribute("role", "status");
    loader.setAttribute("aria-live", "polite");
    loader.innerHTML = `
      <div class="loader-card">
        <div class="loader-orbit" aria-hidden="true">
          <span></span>
          <span></span>
          <span></span>
        </div>
        <strong>Preparing D-View</strong>
        <small>Loading your learning space...</small>
      </div>
    `;
    document.body.appendChild(loader);
  }

  loader.classList.add("active");
}

// Animates content into view while scrolling.
function setupScrollReveal() {
  const revealItems = document.querySelectorAll(
    ".section, .page-hero, .course-card, .blog-card, .steps article, .info-grid article, .lesson-main, .lesson-side, .contact-form, .contact-card, .admin-login, .admin-panel, .admin-preview"
  );

  if (!("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealItems.forEach((item, index) => {
    item.classList.add("reveal-on-scroll");
    item.style.setProperty("--reveal-delay", `${Math.min(index * 25, 220)}ms`);
    observer.observe(item);
  });
}

// Delays internal page navigation so the loading animation is visible.
document.addEventListener("click", (event) => {
  const link = event.target.closest("a[href]");

  if (!link || link.target === "_blank" || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return;
  }

  const href = link.getAttribute("href");
  const isPageLink = href && href.endsWith(".html");

  if (isPageLink) {
    event.preventDefault();
    showSiteLoader();
    window.setTimeout(() => {
      window.location.href = href;
    }, 4000);
  }
});

// Opens and closes the mobile navigation menu.
if (navToggle && primaryNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    navToggle.classList.toggle("open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      primaryNav.classList.remove("open");
      navToggle.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

// Reads uploaded lecture materials from local browser storage.
function getSavedMaterials() {
  const saved = localStorage.getItem("dViewMaterials");
  return saved ? JSON.parse(saved) : defaultMaterials;
}

// Saves uploaded lecture materials into local browser storage.
function saveMaterials(materials) {
  localStorage.setItem("dViewMaterials", JSON.stringify(materials));
}

// Builds material cards for public lecture pages and admin previews.
function renderMaterialCards(items) {
  if (!items.length) {
    return `<div class="media-placeholder">No uploaded material is available yet.</div>`;
  }

  return items
    .map(
      (item, index) => `
        <article class="material-card" style="--delay: ${index * 90}ms">
          <div class="material-type">${item.type}</div>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
          <a class="button secondary" href="${item.url}" target="_blank" rel="noopener">Open Material</a>
        </article>
      `
    )
    .join("");
}

// Displays the latest admin-uploaded materials on lecture pages.
function renderLectureMaterials() {
  if (!materialList) {
    return;
  }

  const lectureKey = materialList.dataset.lecture;
  const materials = getSavedMaterials();
  materialList.innerHTML = renderMaterialCards(materials[lectureKey] || []);
}

// Displays a compact list of saved materials on the admin page.
function renderAdminPreview() {
  if (!adminMaterialPreview) {
    return;
  }

  const materials = getSavedMaterials();
  const allItems = Object.entries(materials).flatMap(([lecture, items]) =>
    items.map((item) => ({ ...item, lecture }))
  );

  adminMaterialPreview.innerHTML = allItems.length
    ? allItems
        .map(
          (item) => `
            <div class="admin-preview-item">
              <strong>${item.title}</strong>
              <span>${item.lecture.replace("-", " ")} / ${item.type}</span>
            </div>
          `
        )
        .join("")
    : "<p>No materials saved yet.</p>";
}

// Unlocks the admin upload form after authenticator verification.
function unlockAdminPanel() {
  if (!adminPanel) {
    return;
  }

  adminPanel.classList.remove("locked");
  adminPanel.removeAttribute("aria-hidden");
  sessionStorage.setItem("dViewAdminUnlocked", "true");
}

// Converts an ArrayBuffer to a URL-safe string for credential storage.
function bufferToBase64Url(buffer) {
  const bytes = new Uint8Array(buffer);
  let value = "";
  bytes.forEach((byte) => {
    value += String.fromCharCode(byte);
  });
  return btoa(value).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

// Converts a URL-safe credential string back to an ArrayBuffer.
function base64UrlToBuffer(value) {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = base64.padEnd(base64.length + ((4 - (base64.length % 4)) % 4), "=");
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index);
  }
  return bytes.buffer;
}

// Creates a random WebAuthn challenge.
function createChallenge() {
  const challenge = new Uint8Array(32);
  crypto.getRandomValues(challenge);
  return challenge;
}


// Registers the current device/browser as the admin authenticator.
async function registerAdminAuthenticator() {
  if (!window.PublicKeyCredential) {
    adminLoginOutput.textContent = "This browser does not support passkey authentication.";
    return;
  }

  try {
    const credential = await navigator.credentials.create({
      publicKey: {
        challenge: createChallenge(),
        rp: { name: "D-View" },
        user: {
          id: createChallenge(),
          name: "admin@d-view.local",
          displayName: "D-View Admin"
        },
        pubKeyCredParams: [{ type: "public-key", alg: -7 }, { type: "public-key", alg: -257 }],
        authenticatorSelection: {
          authenticatorAttachment: "platform",
          userVerification: "preferred"
        },
        timeout: 60000,
        attestation: "none"
      }
    });

    localStorage.setItem("dViewAdminCredential", bufferToBase64Url(credential.rawId));
    adminLoginOutput.textContent = "Authenticator registered. You can now verify to unlock uploads.";
  } catch (error) {
    adminLoginOutput.textContent = "Authenticator setup was cancelled or failed.";
  }
}

// Verifies the registered admin authenticator before unlocking uploads.
async function verifyAdminAuthenticator() {
  if (!window.PublicKeyCredential) {
    adminLoginOutput.textContent = "This browser does not support passkey authentication.";
    return;
  }

  const credentialId = localStorage.getItem("dViewAdminCredential");
  if (!credentialId) {
    adminLoginOutput.textContent = "Set up the admin authenticator first.";
    return;
  }

  try {
    await navigator.credentials.get({
      publicKey: {
        challenge: createChallenge(),
        allowCredentials: [
          {
            id: base64UrlToBuffer(credentialId),
            type: "public-key"
          }
        ],
        userVerification: "preferred",
        timeout: 60000
      }
    });

    unlockAdminPanel();
    adminLoginOutput.textContent = "Authenticator verified. Uploads are unlocked.";
  } catch (error) {
    adminLoginOutput.textContent = "Authenticator verification was cancelled or failed.";
  }
}

// Renders lecture cards and applies lecture filters.
function renderCourses(filter = "all") {
  if (!courseGrid) {
    return;
  }

  const visibleLectures =
    filter === "all" ? lectures : lectures.filter((lecture) => lecture.category === filter);

  courseGrid.innerHTML = visibleLectures
    .map(
      (lecture) => `
        <article class="course-card">
          <div class="course-media">
            <img src="${lecture.image}" alt="${lecture.title}">
          </div>
          <div class="tag-row">
            <span class="tag">${lecture.category.replace("-", " ")}</span>
            <span class="tag">${lecture.subject}</span>
          </div>
          <h3>${lecture.title}</h3>
          <p>${lecture.description}</p>
          <div class="lecture-meta">
            <span>${lecture.duration}</span>
            <span>${lecture.format}</span>
          </div>
          <ul class="outcome-list">
            ${lecture.outcomes.map((outcome) => `<li>${outcome}</li>`).join("")}
          </ul>
          <a class="button secondary" href="${lecture.url}">${lecture.action}</a>
        </article>
      `
    )
    .join("");
}

// Renders blog cards on the blog page.
function renderBlogPosts() {
  if (!blogGrid) {
    return;
  }

  blogGrid.innerHTML = posts
    .map(
      (post) => `
        <article class="blog-card">
          <img src="${post.image}" alt="${post.title}">
          <h3>${post.title}</h3>
          <p>${post.excerpt}</p>
        </article>
      `
    )
    .join("");
}

// Reads saved learner feedback from local browser storage.
function getFeedback() {
  const saved = localStorage.getItem("dViewFeedback");
  return saved ? JSON.parse(saved) : starterFeedback;
}

// Saves learner feedback to local browser storage.
function saveFeedback(items) {
  localStorage.setItem("dViewFeedback", JSON.stringify(items));
}

// Displays recent learner feedback on the feedback page.
function renderFeedback() {
  if (!feedbackFeed) {
    return;
  }

  const items = getFeedback();
  feedbackFeed.innerHTML = items
    .slice(0, 6)
    .map(
      (item) => `
        <div class="feedback-item">
          <strong>${item.name}</strong>
          <div class="stars">${item.rating}/5 stars</div>
          <p><strong>${item.course}</strong></p>
          <p>${item.thoughts}</p>
        </div>
      `
    )
    .join("");
}

// Fills the feedback form lecture dropdown.
function populateCourseOptions() {
  if (!courseName) {
    return;
  }

  courseName.innerHTML = lectures
    .map((lecture) => `<option value="${lecture.title}">${lecture.title}</option>`)
    .join("");
}

// Creates a short summary from pasted lecture notes.
function summarizeText(text) {
  const sentences = text
    .replace(/\s+/g, " ")
    .split(/(?<=[.!?])\s+/)
    .filter(Boolean);
  const selected = sentences.slice(0, 3);

  if (!selected.length) {
    return "Add a few lines of lecture text and D-View will create a quick study summary.";
  }

  return selected.map((sentence) => `- ${sentence}`).join("\n");
}

// Handles lecture filter button clicks.
document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    renderCourses(button.dataset.filter);
  });
});

// Handles learner feedback submissions.
if (feedbackForm) {
  feedbackForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(feedbackForm);
    const nextItem = {
      name: formData.get("learnerName").trim(),
      course: formData.get("courseName"),
      rating: Number(formData.get("rating")),
      thoughts: formData.get("thoughts").trim()
    };

    saveFeedback([nextItem, ...getFeedback()]);
    feedbackForm.reset();
    renderFeedback();
  });
}

// Handles note-summary form submissions.
if (summaryForm) {
  summaryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    summaryOutput.textContent = summarizeText(summaryInput.value.trim());
  });
}

// Handles contact form submissions.
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    contactForm.reset();
    contactOutput.textContent = "Thank you. Your message has been prepared for the D-View team.";
  });
}

// Handles admin authenticator setup and verification.
if (adminLogin) {
  if (sessionStorage.getItem("dViewAdminUnlocked") === "true") {
    unlockAdminPanel();
  }

  if (setupAuthenticator) {
    setupAuthenticator.addEventListener("click", registerAdminAuthenticator);
  }

  adminLogin.addEventListener("submit", (event) => {
    event.preventDefault();
    verifyAdminAuthenticator();
  });
}

// Handles admin material uploads.
if (adminPanel) {
  adminPanel.addEventListener("submit", (event) => {
    event.preventDefault();

    if (adminPanel.classList.contains("locked")) {
      adminOutput.textContent = "Unlock admin access before uploading.";
      return;
    }

    const formData = new FormData(adminPanel);
    const lectureKey = formData.get("adminLecture");
    const materials = getSavedMaterials();
    const nextMaterial = {
      title: formData.get("materialTitle").trim(),
      type: formData.get("materialType"),
      url: formData.get("materialUrl").trim(),
      description: formData.get("materialDescription").trim()
    };

    materials[lectureKey] = [nextMaterial, ...(materials[lectureKey] || [])];
    saveMaterials(materials);
    adminPanel.reset();
    adminOutput.textContent = "Material saved. Learners will see it when they open the lecture.";
    renderAdminPreview();
  });
}

// Runs page-specific render functions when elements exist.
renderCourses();
renderBlogPosts();
populateCourseOptions();
renderFeedback();
renderLectureMaterials();
renderAdminPreview();
setupScrollReveal();
