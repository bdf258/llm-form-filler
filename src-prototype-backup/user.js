const questions = [
  {
    title: "AI system identification",
    prompt:
      "Please describe what the AI system does and, at a high level, how it works.",
    tags: ["Overview", "System"],
    sources: ["Product wiki", "Architecture diagrams"],
    outline: [
      "Purpose and value proposition",
      "Core workflow and user interactions",
      "Model or algorithmic components",
      "Guardrails and human oversight",
    ],
  },
  {
    title:
      "Project or business operation which will use the AI system for the identified use case",
    prompt:
      "Please describe the benefits expected by Unit4 from the particular AI system use-case. Please include a list of the groups of individuals who may be impacted by the AI system (for example, AI users, customers, marketing subscribers, employees, etc.).",
    tags: ["Business impact", "Stakeholders"],
    sources: ["Roadmap deck", "OKR tracker", "Customer research"],
    outline: [
      "Primary business objective",
      "Expected measurable outcomes",
      "Impacted teams and personas",
      "Risk or mitigation considerations",
    ],
  },
  {
    title:
      "Name the roles or employees responsible for implementing the AI system",
    prompt:
      "Please identify the key stakeholder(s) for the project, as well as the designated project manager. Please name the colleagues responsible for managing the process on a day-to-day basis and, where possible, provide an overview of their level of literacy or familiarity with the AI system.",
    tags: ["People", "Implementation"],
    sources: ["Org chart", "Delivery plan", "RACI matrix"],
    outline: [
      "Executive sponsor and decision owners",
      "Project manager and delivery pods",
      "Subject matter experts",
      "AI literacy / enablement plans",
    ],
  },
  {
    title:
      "Name the roles or employees responsible for maintaining the data and data quality of the data sets used by the AI system",
    prompt:
      "Please identify the roles or employees responsible for the datasets used for training, validating or testing the AI system",
    tags: ["Data", "Stewardship"],
    sources: ["Data governance catalog", "MLOps runbook"],
    outline: [
      "Source systems and ingestion owners",
      "Quality assurance roles",
      "Access controls and privacy leads",
      "Escalation procedure",
    ],
  },
  {
    title:
      "Please list or describe the data sets used to process, train, validate or test the AI system",
    prompt:
      "Please describe the type of data being used, how it is collected and who will be in charge of checking its quality and accuracy. Please confirm if any personal data will be processed by the AI system and if a DPIA has been completed and signed off.",
    tags: ["Data", "Compliance"],
    sources: ["Dataset registry", "DPIA records", "Data ingestion docs"],
    outline: [
      "Dataset name and description",
      "Collection and refresh cadence",
      "Quality controls",
      "Personal data handling and DPIA status",
    ],
  },
  {
    title: "Is any third party service provider involved in the process?",
    prompt:
      "If so, please provide details and ask them to complete the second sheet of this document (\"AI Technical Inof (AI Provider)\".",
    tags: ["Vendors", "Risk"],
    sources: ["Procurement records", "Security reviews"],
    outline: [
      "Third-party overview",
      "Contract scope and data exchange",
      "Compliance certifications",
      "Next actions / documentation",
    ],
  },
  {
    title:
      "If the AI system will be implemented in a specific environment, please provide details about that deployment context.",
    prompt:
      "The key relevant elements of the deployment environment could be geographical area, languages, cultural considerations and legal requirements of the deployment area, behavioural, social and physiological human traits that can be present in a geography, which could have a direct impact on how the AI system will be implemented by the business.",
    tags: ["Deployment", "Context"],
    sources: ["Market research", "Localization checklist", "Regulatory tracker"],
    outline: [
      "Geographies and locales",
      "User groups and cultural considerations",
      "Regulatory constraints",
      "Operational rollout plan",
    ],
  },
];

const TOTAL_QUESTIONS = 60;
let currentIndex = 0;
const responses = new Map();

const elements = {
  counter: document.getElementById("question-counter"),
  progress: document.getElementById("progress-bar"),
  title: document.getElementById("question-title"),
  prompt: document.getElementById("question-description"),
  tags: document.getElementById("question-tags"),
  sources: document.getElementById("question-sources"),
  textarea: document.getElementById("response"),
  preview: document.getElementById("preview"),
  status: document.getElementById("status-text"),
  outlineBtn: document.getElementById("insert-outline"),
  summaryBtn: document.getElementById("insert-summary"),
  nextBtn: document.getElementById("next-question"),
  prevBtn: document.getElementById("prev-question"),
};

function formatProgress(index) {
  const total = TOTAL_QUESTIONS;
  const percent = Math.min(100, Math.round(((index + 1) / total) * 100));
  elements.counter.textContent = `Question ${index + 1} of ${total}`;
  elements.progress.style.width = `${percent}%`;
}

function renderQuestion(index) {
  const question = questions[index] ?? {
    title: `Placeholder question ${index + 1}`,
    prompt: "Reserved for extended questionnaire.",
    tags: ["TBD"],
    sources: ["Add details from admin"],
    outline: ["Add outline"],
  };

  elements.title.textContent = question.title;
  elements.prompt.textContent = question.prompt;

  elements.tags.innerHTML = "";
  question.tags.forEach((tag) => {
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.textContent = tag;
    elements.tags.appendChild(badge);
  });

  elements.sources.innerHTML = "";
  question.sources.forEach((source) => {
    const badge = document.createElement("span");
    badge.className = "filter";
    badge.textContent = source;
    elements.sources.appendChild(badge);
  });

  const saved = responses.get(index) ?? "";
  elements.textarea.value = saved;
  elements.preview.innerHTML = saved ? marked.parse(saved) : "<p style=\"color: var(--muted);\">Live preview will appear here.</p>";

  formatProgress(index);
  elements.prevBtn.disabled = index === 0;
  elements.nextBtn.textContent = index + 1 === TOTAL_QUESTIONS ? "Finish" : "Next";
}

function debounce(fn, delay) {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
}

const persistDraft = debounce(() => {
  elements.status.textContent = `Draft saved • ${new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  })}`;
}, 400);

elements.textarea.addEventListener("input", (event) => {
  const value = event.target.value;
  responses.set(currentIndex, value);
  elements.preview.innerHTML = value
    ? marked.parse(value)
    : "<p style=\"color: var(--muted);\">Live preview will appear here.</p>";
  persistDraft();
});

elements.nextBtn.addEventListener("click", () => {
  if (currentIndex < TOTAL_QUESTIONS - 1) {
    currentIndex += 1;
    renderQuestion(currentIndex);
  }
});

elements.prevBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex -= 1;
    renderQuestion(currentIndex);
  }
});

elements.outlineBtn.addEventListener("click", () => {
  const question = questions[currentIndex];
  if (!question) return;
  const outline = question.outline.map((item) => `- ${item}`).join("\n");
  const current = elements.textarea.value;
  const updated = current.includes(outline) ? current : `${current}\n\n${outline}`.trim();
  elements.textarea.value = updated;
  responses.set(currentIndex, updated);
  elements.preview.innerHTML = marked.parse(updated);
  persistDraft();
});

elements.summaryBtn.addEventListener("click", () => {
  const sources = Array.from(elements.sources.querySelectorAll(".filter")).map(
    (node) => node.textContent
  );
  const summary = `**AI assistant summary of sources**\n${sources
    .map((source) => `- ${source}: pending fetch`)
    .join("\n")}`;
  const updated = `${elements.textarea.value}\n\n${summary}`.trim();
  elements.textarea.value = updated;
  responses.set(currentIndex, updated);
  elements.preview.innerHTML = marked.parse(updated);
  persistDraft();
});

const chatInput = document.getElementById("chat-input");
const chatThread = document.getElementById("chat-thread");

function appendChatMessage(role, content) {
  const message = document.createElement("div");
  message.className = `chat-message ${role}`;
  message.innerHTML = content;
  chatThread.appendChild(message);
  chatThread.scrollTop = chatThread.scrollHeight;
}

document.getElementById("chat-send").addEventListener("click", () => {
  const value = chatInput.value.trim();
  if (!value) return;
  appendChatMessage("user", value);
  chatInput.value = "";
  setTimeout(() => {
    appendChatMessage(
      "assistant",
      "I’ll look at the GitHub repo README and LinkedIn profile to pull relevant facts for this question."
    );
  }, 400);
});

renderQuestion(currentIndex);
