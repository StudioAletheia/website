const arcs = [
  {
    title: "Arc I · Rights, Rule, and Revolution",
    indicator: "6.4.CO · Compare political revolutions from Enlightenment ideas",
    summary:
      "Compares American, French, Haitian, and Latin American revolutions to show how Enlightenment ideas challenged absolutism.",
    lessons: [
      "From Absolutism to Enlightenment Revolt",
      "The American Revolution as a Model",
      "The French and Haitian Revolutions",
      "Latin American Independence and Revolutionary Legacy"
    ]
  },
  {
    title: "Arc II · Industry, Empire, and Control",
    indicator: "6.4.CE · Impacts of colonialism and imperialism",
    summary:
      "Links industrial demand for resources and markets to imperial expansion, resistance, and sovereignty loss in Africa and Asia.",
    lessons: [
      "Why Industrial Nations Wanted Empires",
      "Partition, Resistance, and Sovereignty",
      "Social and Cultural Effects of Imperial Rule",
      "Japan and the Global Imperial Race"
    ]
  },
  {
    title: "Arc III · Machines, Cities, and New Lives",
    indicator: "6.4.P · Local and global impacts of industrialization",
    summary:
      "Tracks inventions, urbanization, labor systems, reform movements, and the uneven gains of industrial growth.",
    lessons: [
      "From Agrarian Work to Factory Production",
      "Cities, Labor, and Daily Life",
      "Unions, Strikes, and Reform",
      "Local and Global Consequences"
    ]
  },
  {
    title: "Arc IV · Smoke, Disease, and Environmental Change",
    indicator: "6.4.CX · Environmental impact of industrialization",
    summary:
      "Examines pollution, mining, public health crises, and the long-term environmental legacy of industrial-era growth.",
    lessons: [
      "From Land Change to Industrial Change",
      "Pollution and Production",
      "Health, Housing, and Urban Crisis",
      "Then and Now: Lasting Environmental Damage"
    ]
  },
  {
    title: "Arc V · Nationalism, Competition, and the Road to WWI",
    indicator: "6.4.CC · Progression of nationalism into conflict",
    summary:
      "Follows nationalism from self-rule movements to imperial rivalry, alliances, and the outbreak of World War I.",
    lessons: [
      "Napoleon and the Spread of Nationalism",
      "Nationalism and Self-Rule in the Americas",
      "Nationalism, Empire, and Rivalry",
      "From Nationalism to World War I"
    ]
  }
];

const arcGrid = document.getElementById("arcGrid");

arcs.forEach((arc) => {
  const card = document.createElement("article");
  card.className = "arc-card";
  card.innerHTML = `
    <span class="arc-kicker">Indicator Focus</span>
    <h3>${arc.title}</h3>
    <p class="arc-meta">${arc.indicator}</p>
    <p>${arc.summary}</p>
    <ul class="lesson-list">
      ${arc.lessons.map((lesson) => `<li>${lesson}</li>`).join("")}
    </ul>
  `;

  arcGrid.appendChild(card);
});
