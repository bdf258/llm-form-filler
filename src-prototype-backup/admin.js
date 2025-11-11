const questionBank = [
  {
    id: 1,
    title: "AI system identification",
    category: "AI governance",
    expectedLength: "250-300 words",
    integrations: ["Product wiki", "Architecture diagrams"],
  },
  {
    id: 2,
    title:
      "Project or business operation which will use the AI system for the identified use case",
    category: "Operations",
    expectedLength: "200-250 words",
    integrations: ["Roadmap deck", "OKR tracker"],
  },
  {
    id: 3,
    title: "Name the roles or employees responsible for implementing the AI system",
    category: "Operations",
    expectedLength: "200 words",
    integrations: ["Org chart", "RACI matrix"],
  },
  {
    id: 4,
    title:
      "Name the roles or employees responsible for maintaining the data and data quality of the data sets used by the AI system",
    category: "Data & privacy",
    expectedLength: "200 words",
    integrations: ["Data governance catalog", "MLOps runbook"],
  },
  {
    id: 5,
    title: "Please list or describe the data sets used to process, train, validate or test the AI system",
    category: "Data & privacy",
    expectedLength: "250-300 words",
    integrations: ["Dataset registry", "DPIA records"],
  },
  {
    id: 6,
    title: "Is any third party service provider involved in the process?",
    category: "Risk",
    expectedLength: "150 words",
    integrations: ["Vendor assessments"],
  },
  {
    id: 7,
    title:
      "If the AI system will be implemented in a specific environment, please provide details about that deployment context.",
    category: "Deployment",
    expectedLength: "200-250 words",
    integrations: ["Market research", "Localization checklist"],
  },
];

const contextSources = [
  {
    name: "GitHub repository",
    type: "API",
    freshness: "Indexed 2h ago",
    fields: ["README", "docs/", "CHANGELOG"],
  },
  {
    name: "LinkedIn company page",
    type: "Connector",
    freshness: "Synced nightly",
    fields: ["About", "Posts", "Employee highlights"],
  },
  {
    name: "Knowledge base",
    type: "Search",
    freshness: "Live",
    fields: ["Policies", "Runbooks"],
  },
  {
    name: "Analytics warehouse",
    type: "SQL snapshot",
    freshness: "Updated daily",
    fields: ["KPI dashboard", "Adoption metrics"],
  },
];

const reviewPipeline = [
  {
    stage: "Author",
    team: "Project team",
    notifications: "Daily reminders",
    due: "Rolling",
  },
  {
    stage: "Legal review",
    team: "Legal & Compliance",
    notifications: "Slack + email",
    due: "48h",
  },
  {
    stage: "Data governance",
    team: "Data Office",
    notifications: "Email digest",
    due: "72h",
  },
  {
    stage: "Executive sign-off",
    team: "Steering committee",
    notifications: "Calendar hold",
    due: "Weekly meeting",
  },
];

const listEl = document.getElementById("question-list");
const sourcesEl = document.getElementById("sources-grid");
const reviewEl = document.getElementById("review-table");

function renderQuestionRow(question) {
  const container = document.createElement("div");
  container.className = "question-item";

  const meta = document.createElement("div");
  meta.className = "meta";
  meta.innerHTML = `<strong>${question.title}</strong><small>${question.category} • ${question.expectedLength}</small>`;

  const tools = document.createElement("div");
  tools.className = "action-group";
  tools.innerHTML = `
    <button class="secondary" data-id="${question.id}" data-action="edit">Edit</button>
    <button class="secondary" data-id="${question.id}" data-action="duplicate">Duplicate</button>
  `;

  const tags = document.createElement("div");
  tags.className = "tag-list";
  question.integrations.forEach((integration) => {
    const badge = document.createElement("span");
    badge.className = "filter";
    badge.textContent = integration;
    tags.appendChild(badge);
  });

  container.appendChild(meta);
  container.appendChild(tags);
  container.appendChild(tools);
  return container;
}

function renderSourceCard(source) {
  const card = document.createElement("div");
  card.className = "source-card";
  card.innerHTML = `
    <strong>${source.name}</strong>
    <span class="badge">${source.type}</span>
    <span style="color: var(--muted); font-size: 0.85rem;">${source.freshness}</span>
    <div class="inline-list">${source.fields
      .map((field) => `<span class="filter">${field}</span>`)
      .join("")}</div>
  `;
  return card;
}

function renderReviewRow(row) {
  const tr = document.createElement("tr");
  tr.innerHTML = `
    <td>${row.stage}</td>
    <td>${row.team}</td>
    <td>${row.notifications}</td>
    <td>${row.due}</td>
  `;
  return tr;
}

questionBank.forEach((question) => listEl.appendChild(renderQuestionRow(question)));
contextSources.forEach((source) => sourcesEl.appendChild(renderSourceCard(source)));
reviewPipeline.forEach((row) => reviewEl.appendChild(renderReviewRow(row)));

const addQuestionButton = document.getElementById("add-question");
addQuestionButton.addEventListener("click", () => {
  const nextId = questionBank.length + 1;
  const draft = {
    id: nextId,
    title: `New question ${nextId}`,
    category: "AI governance",
    expectedLength: "200 words",
    integrations: ["New source"],
  };
  questionBank.push(draft);
  listEl.appendChild(renderQuestionRow(draft));
});

const addSourceButton = document.getElementById("add-source");
addSourceButton.addEventListener("click", () => {
  const draft = {
    name: "Internal notes",
    type: "Notion",
    freshness: "Sync configured",
    fields: ["Discovery call notes"],
  };
  contextSources.push(draft);
  sourcesEl.appendChild(renderSourceCard(draft));
});

listEl.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLElement)) return;
  const action = target.dataset.action;
  if (!action) return;
  const id = Number(target.dataset.id);
  const question = questionBank.find((item) => item.id === id);
  if (!question) return;
  if (action === "duplicate") {
    const copy = {
      ...question,
      id: questionBank.length + 1,
      title: `${question.title} (copy)`,
    };
    questionBank.push(copy);
    listEl.appendChild(renderQuestionRow(copy));
  } else if (action === "edit") {
    alert(`Open detail drawer for: ${question.title}`);
  }
});
