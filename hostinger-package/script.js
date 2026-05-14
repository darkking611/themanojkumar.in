const timelineData = [
  {
    company: "MakeMyTrip",
    role: "Senior Product Analyst",
    location: "Bengaluru",
    period: "Jun 2024 - Present",
    kicker: "Product ownership across chatbot journeys, post-sales flows, launch monitoring, and pricing insight loops.",
    summary:
      "This chapter is the clearest bridge into product management. I own the chatbot product lifecycle on the cabs sales page, stepped into an interim PM role for three months, and work closely with engineering on user-facing improvements and business-facing diagnostics.",
    outcomes: [
      "Achieved 18% chatbot conversion, matching human-assisted performance.",
      "Raised chatbot CTR from 2% to 7% through better entry-point design.",
      "Reduced cancellations from 22% to 18% by launching a modification funnel.",
      "Led RCA for a conversion dip and helped restore performance with engineering."
    ],
    tools: ["Roadmaps", "Backlog refinement", "RCA", "Python", "SQL", "Cross-functional execution"]
  },
  {
    company: "Magicpin",
    role: "Senior Product Analyst",
    location: "Gurugram",
    period: "May 2022 - Apr 2024",
    kicker: "Worked across product improvement, wireframes, automation, and business dashboards.",
    summary:
      "I partnered with tech and design teams to improve feature quality, user experience, and monetization outcomes. I also automated recurring workflows, supported merchandising decisions, and built visibility systems for business health.",
    outcomes: [
      "Increased eat-out page weekly views from 1.2M to 1.7M.",
      "Improved product features and usability with design and engineering teams.",
      "Automated offers, user segments, and merchandising updates with custom scripts.",
      "Built revenue and burn dashboards for faster daily decision-making."
    ],
    tools: ["Wireframing", "Python", "Looker Studio", "Revenue tracking", "CTR analysis", "Stakeholder alignment"]
  },
  {
    company: "Magicpin",
    role: "Product Analyst",
    location: "Gurugram",
    period: "Growth path",
    kicker: "Managed partner-facing web and app products with a strong UI and engagement lens.",
    summary:
      "This role sharpened my instincts around product behavior, launch support, and dashboard-led prioritization. It also gave me a durable understanding of how product changes drive supply, demand, and partner outcomes together.",
    outcomes: [
      "Contributed to 23% DAU growth through engagement tracking dashboards.",
      "Managed partner-facing product improvements across web and app surfaces.",
      "Monitored revenue and supply growth through hourly reporting.",
      "Worked deeply with Python, MySQL, BigQuery, Jira, and Bitbucket."
    ],
    tools: ["UI and UX", "BigQuery", "MySQL", "Feature launches", "Reporting systems", "Adoption tracking"]
  },
  {
    company: "Cubastion Consulting",
    role: "Associate Consultant (Business)",
    location: "India",
    period: "Jul 2021 - Apr 2022",
    kicker: "Built operating systems, dashboards, and integrations that trained my execution muscle.",
    summary:
      "I worked on technician allocation logic, NPS dashboards, payment gateway integrations, and process design work. That foundation helped me get comfortable with structured problem-solving and systems thinking early.",
    outcomes: [
      "Optimized technician assignment logic and automated NPS tracking for Voltas.",
      "Managed PayU and SAP integration flows using Siebel technologies.",
      "Executed data-driven projects with Python, SQL, Excel, and Data Studio."
    ],
    tools: ["Process design", "SQL", "Excel", "Data Studio", "Siebel", "Implementation delivery"]
  }
];

const toolkitData = [
  {
    category: "Product",
    title: "Roadmap and Product Ownership",
    description: "I work well where planning, stakeholder alignment, and product delivery meet measurable outcomes.",
    items: ["Roadmap planning", "Product lifecycle management", "Backlog refinement", "Sprint goal definition", "User personas", "Stakeholder management"]
  },
  {
    category: "Analytics",
    title: "Diagnosis and Experimentation",
    description: "I use analytics to identify issues, validate improvements, and turn fuzzy product debates into sharper decisions.",
    items: ["RCA", "Conversion optimization", "CTR analysis", "A/B testing", "Feature validation", "Revenue tracking"]
  },
  {
    category: "Tools",
    title: "Technical and Reporting Stack",
    description: "Comfortable with the toolset needed to query, automate, monitor, and collaborate with cross-functional teams.",
    items: ["Python", "SQL", "MySQL", "Mongo", "Redash", "Adobe Omniture", "Excel", "Google Data Studio", "Jira", "Bitbucket"]
  },
  {
    category: "Design",
    title: "Design and Delivery Collaboration",
    description: "I use wireframes, requirements, and user feedback loops to make implementation clearer and more useful.",
    items: ["Wireframing", "Figma basics", "Requirement analysis", "User feedback analysis", "QA coordination", "UX review"]
  }
];

const timelineList = document.getElementById("timeline-list");
const timelineDetail = document.getElementById("timeline-detail");
const toolkitControls = document.getElementById("toolkit-controls");
const toolkitGrid = document.getElementById("toolkit-grid");

function buildTimeline() {
  timelineData.forEach((entry, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "timeline-trigger";
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", index === 0 ? "true" : "false");
    button.innerHTML = `
      <span class="role">${entry.role}</span>
      <span class="company">${entry.company} &middot; ${entry.location}</span>
      <span class="period">${entry.period}</span>
    `;

    button.addEventListener("click", () => {
      document
        .querySelectorAll(".timeline-trigger")
        .forEach((item) => item.setAttribute("aria-selected", "false"));
      button.setAttribute("aria-selected", "true");
      renderTimelineDetail(entry);
    });

    timelineList.appendChild(button);
  });

  renderTimelineDetail(timelineData[0]);
}

function renderTimelineDetail(entry) {
  timelineDetail.innerHTML = `
    <p class="timeline-kicker">${entry.company} &middot; ${entry.location}</p>
    <h3>${entry.role}</h3>
    <p>${entry.kicker}</p>
    <p>${entry.summary}</p>
    <ul class="timeline-points">
      ${entry.outcomes.map((item) => `<li>${item}</li>`).join("")}
    </ul>
    <ul class="timeline-tools">
      ${entry.tools.map((tool) => `<li>${tool}</li>`).join("")}
    </ul>
  `;
}

function buildToolkit() {
  const categories = ["All", ...new Set(toolkitData.map((item) => item.category))];

  categories.forEach((category, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `filter-chip${index === 0 ? " active" : ""}`;
    button.textContent = category;
    button.addEventListener("click", () => {
      document.querySelectorAll(".filter-chip").forEach((chip) => chip.classList.remove("active"));
      button.classList.add("active");
      renderToolkit(category);
    });
    toolkitControls.appendChild(button);
  });

  renderToolkit("All");
}

function renderToolkit(category) {
  const visibleItems =
    category === "All"
      ? toolkitData
      : toolkitData.filter((item) => item.category === category);

  toolkitGrid.innerHTML = visibleItems
    .map(
      (item) => `
        <article class="tool-card">
          <p class="eyebrow">${item.category}</p>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
          <div class="tool-pills">
            ${item.items.map((tool) => `<span class="tool-pill">${tool}</span>`).join("")}
          </div>
        </article>
      `
    )
    .join("");
}

function animateCounters() {
  const counters = document.querySelectorAll("[data-count]");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const element = entry.target;
        const target = Number(element.dataset.count);
        const decimals = Number.isInteger(target) ? 0 : 1;
        const duration = 1300;
        const start = performance.now();

        function step(timestamp) {
          const progress = Math.min((timestamp - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const value = target * eased;
          element.textContent = value.toFixed(decimals);
          if (progress < 1) {
            requestAnimationFrame(step);
          }
        }

        requestAnimationFrame(step);
        observer.unobserve(element);
      });
    },
    { threshold: 0.45 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

function setupReveal() {
  const nodes = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  nodes.forEach((node) => observer.observe(node));
}

function setupScrollSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".site-nav a");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    {
      rootMargin: "-35% 0px -45% 0px",
      threshold: 0
    }
  );

  sections.forEach((section) => observer.observe(section));
}

buildTimeline();
buildToolkit();
animateCounters();
setupReveal();
setupScrollSpy();
