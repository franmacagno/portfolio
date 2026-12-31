// Consulting page — role tabs + radar chart (static port of the Consulting board's logic)
(function () {
  var RADAR_UNIT = [
    { x: 0, y: -1 },
    { x: 0.8660254, y: -0.5 },
    { x: 0.8660254, y: 0.5 },
    { x: 0, y: 1 },
    { x: -0.8660254, y: 0.5 },
    { x: -0.8660254, y: -0.5 }
  ];
  var RADAR_CX = 200, RADAR_CY = 200, RADAR_MAXR = 120;
  var RADAR_AXES = ['Research & Analysis', 'Strategy & Concept', 'UX & Visual Design', 'Prototyping & Testing', 'Leadership & Management', 'AI & Technology'];

  var CONSULTING_MODES = [
    {
      key: 'strategic', label: 'Strategic Designer',
      values: [98, 90, 35, 50, 65, 70],
      need: "Understand what's really happening.",
      desc: "I look beyond the initial request, questioning assumptions and connecting business needs, user experiences and internal processes to identify the problems worth solving.",
      idealFor: "Companies facing complex challenges, unclear requirements or operational inefficiencies.",
      input: "Business challenges, existing documentation, operational data and stakeholder feedback.",
      role: "Research, stakeholder interviews, ecosystem mapping, service analysis and problem definition.",
      aiShort: "Research synthesis, data analysis, documentation review and pattern identification.",
      toolsText: "Miro · Claude · NotebookLM · ChatGPT",
      output: "Business diagnosis, journey maps, service blueprints, prioritized opportunities and recommended actions.",
      experience: "Naranja, Foxbox."
    },
    {
      key: 'fullstack', label: 'Full-stack Designer',
      values: [85, 95, 95, 95, 70, 80],
      need: "From the first idea to a market-ready digital product.",
      desc: "I work alongside founders and early-stage teams as a multidisciplinary design partner, combining strategy, research, UX/UI design and technical collaboration to define an MVP and establish the foundations of a new digital product.",
      idealFor: "Startups, founders and small teams that need a versatile, end-to-end design partner.",
      input: "Business ideas, market opportunities, initial requirements, budget, timelines and technical constraints.",
      role: "Digital product conceptualization, MVP definition, UX/UI design, branding, visual assets, wireframes, user testing, backlog definition, product metrics, developer handoff and design QA.",
      aiShort: "Market research, concept exploration, rapid prototyping, visual asset generation, requirements documentation and backlog organization.",
      toolsText: "Figma · Miro · Claude · ChatGPT · GitHub · Storybook",
      output: "Digital product concept, MVP scope, visual identity, interactive prototypes, high-fidelity designs, prioritized backlog, implementation specifications and measurement plan.",
      experience: "1and1Life, Open Meta DAO."
    },
    {
      key: 'product', label: 'Product Designer',
      values: [50, 65, 98, 90, 50, 65],
      need: "Bring your digital product to life.",
      desc: "I take a hands-on approach to design, combining user experience, visual execution and technical collaboration to help teams deliver solutions ready for implementation.",
      idealFor: "Companies developing, improving or launching digital products.",
      input: "Product requirements, existing interfaces, brand guidelines, user feedback and technical constraints.",
      role: "UX/UI design, visual direction, interaction design, design systems, developer handoff and design QA.",
      aiShort: "Interface exploration, visual asset generation, rapid prototyping and design documentation.",
      toolsText: "Figma · Claude · Storybook · GitHub",
      output: "High-fidelity designs, interactive prototypes, reusable components, design specifications and implementation support.",
      experience: "HeyTutor, Hydrogen Health, Ocient, RAY."
    },
    {
      key: 'lead', label: 'Design Lead',
      values: [65, 85, 65, 40, 98, 60],
      need: "Build and scale your design team.",
      desc: "Having built and led design teams, I help organizations establish the structure, processes and collaborative practices needed to make design more effective across the business.",
      idealFor: "Growing companies, existing design teams or organizations building a design department.",
      input: "Organizational structure, team capabilities, existing workflows, business goals and operational challenges.",
      role: "Team building, mentoring, design strategy, workshop facilitation, process definition and cross-functional alignment.",
      aiShort: "Knowledge management, workflow optimization, documentation and identification of automation opportunities.",
      toolsText: "Miro · Figma · Notion · Jira · Claude",
      output: "Team structure, design playbooks, operational frameworks, improved workflows and a design maturity roadmap.",
      experience: "Naranja, Emergence, Foxbox."
    },
    {
      key: 'ai', label: 'AI Consultant',
      values: [95, 85, 35, 65, 75, 98],
      need: "Find where AI can add real value.",
      desc: "I combine my Product and Service Design experience with research into emerging AI technologies to identify practical opportunities for improving digital products, services and business operations.",
      idealFor: "Companies looking to integrate AI but unsure where to start or which opportunities to prioritize.",
      input: "Existing digital products, service journeys, internal workflows, repetitive tasks and business objectives.",
      role: "Process mapping, AI research, opportunity identification, tool evaluation, preliminary feasibility analysis and prioritization.",
      aiShort: "Workflow analysis, AI capability research, proof-of-concept exploration and automation mapping.",
      toolsText: "Claude · ChatGPT · NotebookLM · n8n · Miro",
      output: "AI opportunity maps, recommended tools, proposed use cases, preliminary feasibility assessments and an implementation roadmap.",
      experience: "HeyTutor, AI-assisted design workflows."
    }
  ];

  function axisCls(v) {
    return v >= 80 ? 'is-high' : (v < 50 ? 'is-low' : '');
  }

  function render(idx) {
    var mode = CONSULTING_MODES[idx];
    var vtx = mode.values.map(function (v, i) {
      return {
        x: RADAR_CX + RADAR_UNIT[i].x * (v / 100) * RADAR_MAXR,
        y: RADAR_CY + RADAR_UNIT[i].y * (v / 100) * RADAR_MAXR
      };
    });
    var radarPath = 'M ' + vtx.map(function (p) { return p.x.toFixed(1) + ',' + p.y.toFixed(1); }).join(' L ') + ' Z';

    var shape = document.getElementById('radarShape');
    if (shape) shape.setAttribute('d', radarPath);

    for (var i = 0; i < 6; i++) {
      var v = document.getElementById('v' + i);
      if (v) { v.setAttribute('cx', vtx[i].x.toFixed(1)); v.setAttribute('cy', vtx[i].y.toFixed(1)); }
      var label = document.getElementById('axis' + i);
      if (label) {
        label.classList.remove('is-high', 'is-low');
        var cls = axisCls(mode.values[i]);
        if (cls) label.classList.add(cls);
      }
    }

    var need = document.getElementById('modeNeed');
    if (need) need.textContent = mode.need;
    var desc = document.getElementById('modeDesc');
    if (desc) desc.textContent = mode.desc;
    var idealFor = document.getElementById('modeIdealFor');
    if (idealFor) idealFor.textContent = mode.idealFor;
    var input = document.getElementById('modeInput');
    if (input) input.textContent = mode.input;
    var role = document.getElementById('modeRole');
    if (role) role.textContent = mode.role;
    var ai = document.getElementById('modeAi');
    if (ai) ai.textContent = mode.aiShort;
    var tools = document.getElementById('modeTools');
    if (tools) tools.textContent = mode.toolsText;
    var output = document.getElementById('modeOutput');
    if (output) output.textContent = mode.output;
    var experience = document.getElementById('modeExperience');
    if (experience) experience.textContent = mode.experience;

    var tabs = document.querySelectorAll('.mode-tab');
    tabs.forEach(function (tab, i) {
      var active = i === idx;
      tab.classList.toggle('mode-tab-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    var mobileLabel = document.getElementById('modeMobileLabel');
    if (mobileLabel) mobileLabel.textContent = mode.label;
    for (var d = 0; d < CONSULTING_MODES.length; d++) {
      var dot = document.getElementById('modeDot' + d);
      if (dot) dot.classList.toggle('mode-tab-active', d === idx);
    }

    currentMode = idx;
  }

  var currentMode = 0;

  function goToMode(i) {
    var n = CONSULTING_MODES.length;
    render(((i % n) + n) % n);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var tabs = document.querySelectorAll('.mode-tab');
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { render(i); });
    });

    var prevBtn = document.getElementById('modePrevBtn');
    var nextBtn = document.getElementById('modeNextBtn');
    if (prevBtn) prevBtn.addEventListener('click', function () { goToMode(currentMode - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goToMode(currentMode + 1); });

    var panel = document.getElementById('frameworkPanel');
    if (panel) {
      var touchStartX = null, touchStartY = null;
      panel.addEventListener('touchstart', function (e) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }, { passive: true });
      panel.addEventListener('touchend', function (e) {
        if (touchStartX === null) return;
        var dx = e.changedTouches[0].clientX - touchStartX;
        var dy = e.changedTouches[0].clientY - (touchStartY || 0);
        touchStartX = null; touchStartY = null;
        if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
        if (dx < 0) goToMode(currentMode + 1); else goToMode(currentMode - 1);
      }, { passive: true });
    }

    render(0);
  });
})();
