// Consulting page — mode tabs + radar chart (static port of the Consulting board's logic)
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

  var CONSULTING_MODES = [
    {
      key: 'diagnose', label: 'Diagnose',
      values: [95, 85, 95, 30, 15, 45],
      need: "I need to understand the problem.",
      input: "Business context, existing documentation, operational data and user feedback.",
      role: "Understand the business, question assumptions, map the current experience and identify the problems worth solving.",
      aiShort: "Research synthesis, documentation analysis and dynamic journey mapping.",
      toolsText: "Claude · NotebookLM · Miro · n8n",
      output: "Business or product diagnosis, identified opportunities and recommended next steps."
    },
    {
      key: 'define', label: 'Define',
      values: [65, 95, 80, 65, 35, 50],
      need: "I know the problem.",
      input: "A defined problem, business goals, budget and technical constraints.",
      role: "Explore possible solutions, evaluate feasibility, define priorities and establish a realistic project scope.",
      aiShort: "Market and competitor research, solution exploration and requirements documentation.",
      toolsText: "Claude · ChatGPT · Miro",
      output: "Solution proposals, prioritized requirements, estimated project scope and roadmap."
    },
    {
      key: 'create', label: 'Create',
      values: [35, 45, 40, 95, 95, 85],
      need: "I have a solution in mind.",
      input: "Solution concepts, product requirements and technical constraints.",
      role: "Direct the design process, turn ideas into tangible solutions, collaborate with technical teams and coordinate validation.",
      aiShort: "Interface exploration, rapid prototyping and design-to-development documentation.",
      toolsText: "Figma · Claude · GitHub · Storybook",
      output: "Interactive prototypes, design proposals, validation findings and implementation specifications, depending on the agreed scope."
    },
    {
      key: 'improve', label: 'Improve',
      values: [80, 65, 75, 80, 55, 95],
      need: "I have an existing product or service.",
      input: "Existing products, workflows, performance data and user feedback.",
      role: "Identify friction, evaluate the current experience, prioritize improvements and define how to measure their impact.",
      aiShort: "Feedback analysis, product/process review and workflow automation opportunities.",
      toolsText: "Claude · n8n · Figma · GitHub",
      output: "Actionable improvements, prioritized backlog and measurement plan."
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
    if (need) need.textContent = '"' + mode.need + '"';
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

    var tabs = document.querySelectorAll('.mode-tab');
    tabs.forEach(function (tab, i) {
      var active = i === idx;
      tab.classList.toggle('mode-tab-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var tabs = document.querySelectorAll('.mode-tab');
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { render(i); });
    });
    render(0);
  });
})();
