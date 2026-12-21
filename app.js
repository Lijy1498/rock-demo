const samples = [
  { id: "01", name: "Gypsum", kind: "gypsum", hardness: 2, streak: "White", uv: "No visible glow", acid: "No visible reaction", colors: ["#e6dcc3", "#b9a98a", "#f0e8d5"] },
  { id: "02", name: "Calcite", kind: "calcite", hardness: 3, streak: "White", uv: "Soft orange glow", acid: "Bubbles form on the surface", colors: ["#d9b795", "#a77955", "#efd8b9"] },
  { id: "03", name: "Fluorite", kind: "fluorite", hardness: 4, streak: "White", uv: "Bright purple glow", acid: "No visible reaction", colors: ["#9b80ad", "#594b76", "#c5a4ce"] },
  { id: "04", name: "Quartz", kind: "quartz", hardness: 7, streak: "White", uv: "No visible glow", acid: "No visible reaction", colors: ["#d8d1bd", "#928b79", "#f0eee3"] },
  { id: "05", name: "Hematite", kind: "hematite", hardness: 6, streak: "Reddish brown", uv: "No visible glow", acid: "No visible reaction", colors: ["#837267", "#483c37", "#aa978b"] },
  { id: "06", name: "Pyrite", kind: "pyrite", hardness: 6.5, streak: "Greenish black", uv: "No visible glow", acid: "No visible reaction", colors: ["#c59b4e", "#725522", "#e0bd72"] },
];

const hardnessTools = [
  { id: "fingernail", name: "Fingernail", hardness: 2.5 },
  { id: "penny", name: "Copper penny", hardness: 3.5 },
  { id: "knife", name: "Knife blade", hardness: 5.5 },
  { id: "ceramic", name: "Ceramic plate", hardness: 7 },
];
const testNames = { uv: "UV light", streak: "Scratch plate", acid: "Acid test" };
const state = Object.fromEntries(samples.map((sample) => [sample.id, { tests: {}, identified: false }]));
let selectedId = samples[0].id;

const splashScreen = document.querySelector("#splash-screen");
const gameScreen = document.querySelector("#game-screen");
const splashTitle = document.querySelector("#splash-title");
const splashCopy = document.querySelector("#splash-copy");
const splashStart = document.querySelector("#splash-start");
const sampleList = document.querySelector("#sample-list");
const art = document.querySelector("#specimen-art");
const observationList = document.querySelector("#observation-list");
const guessSelect = document.querySelector("#mineral-guess");
const feedback = document.querySelector("#guess-feedback");
const hardnessContainer = document.querySelector("#hardness-tools");
const testAnimationClasses = ["is-testing-hardness", "is-testing-uv", "is-testing-streak", "is-testing-acid"];

function animateTest(test) {
  art.classList.remove(...testAnimationClasses);
  void art.offsetWidth;
  art.classList.add(`is-testing-${test}`);
}

function showSplash(completed = false) {
  splashTitle.innerHTML = completed ? "Collection<br><span>complete.</span>" : "A field guide<br><span>to the unknown.</span>";
  splashCopy.textContent = completed
    ? "You identified all six minerals. Ready to explore the collection again?"
    : "Six mystery minerals. A few simple tests. Follow the clues and identify each sample.";
  splashStart.innerHTML = `${completed ? "Play again" : "Start the game"} <span aria-hidden="true">↗</span>`;
  gameScreen.hidden = true;
  splashScreen.hidden = false;
}

function startGame() {
  for (const sample of samples) {
    state[sample.id].tests = {};
    state[sample.id].identified = false;
  }
  selectedId = samples[0].id;
  renderSelected();
  updateProgress();
  splashScreen.hidden = true;
  gameScreen.hidden = false;
}

function mineralArt(sample, className = "") {
  const [light, mid, dark] = sample.colors;
  const id = `mineral-${sample.id}-${className || "main"}`;
  let shape;

  if (sample.kind === "quartz" || sample.kind === "gypsum") {
    const crystals = sample.kind === "quartz"
      ? `<path d="M92 183 98 99 124 59 150 100 155 188Z" fill="url(#${id}-a)"/><path d="m98 99 26-40v133l-32-9Z" fill="url(#${id}-b)"/><path d="m124 59 26 41-26 92Z" fill="url(#${id}-c)"/><path d="m148 184 3-66 22-34 20 34 3 72Z" fill="url(#${id}-a)"/><path d="m151 118 22-34v97l-25 3Z" fill="url(#${id}-b)"/><path d="m173 84 20 34-20 63Z" fill="url(#${id}-c)"/><path d="m57 187 4-51 17-28 17 30-1 48Z" fill="url(#${id}-a)"/>`
      : `<path d="m63 186 9-74 29-28 30 33-7 69Z" fill="url(#${id}-a)"/><path d="m72 112 29-28-3 100-35 2Z" fill="url(#${id}-b)"/><path d="m101 84 30 33-33 67Z" fill="url(#${id}-c)"/><path d="m119 187 8-94 29-37 31 39-9 94Z" fill="url(#${id}-a)"/><path d="m127 93 29-37v131l-37 0Z" fill="url(#${id}-b)"/><path d="m156 56 31 39-37 92Z" fill="url(#${id}-c)"/>`;
    shape = `${crystals}<ellipse cx="130" cy="188" rx="85" ry="13" fill="#534d41" opacity=".22"/>`;
  } else if (sample.kind === "fluorite") {
    shape = `<path d="m68 128 46-69 82 25-8 92-65 27-60-28Z" fill="url(#${id}-a)"/><path d="m68 128 46-69 12 116-63 0Z" fill="url(#${id}-b)"/><path d="m114 59 82 25-70 91Z" fill="url(#${id}-c)"/><path d="m126 175 70-91-8 92-65 27Z" fill="url(#${id}-a)"/><path d="m76 119 35-49m-27 90 44 14m29-94 28 11" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="3"/><path d="m103 107 20-30 20 31-20 31Z" fill="#ddd0e7" opacity=".42"/>`;
  } else if (sample.kind === "calcite") {
    shape = `<path d="m58 155 16-75 63-28 59 42-13 81-66 22-55-14Z" fill="url(#${id}-a)"/><path d="m58 155 16-75 63 68-75 49Z" fill="url(#${id}-b)"/><path d="m74 80 63-28-1 96Z" fill="url(#${id}-c)"/><path d="m137 148 59-54-13 81-66 22Z" fill="url(#${id}-b)"/><path d="m89 94 32-19m-42 77 48-23m32-48 24 20" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="4"/><path d="m104 151 29-19 31 14-7 32-34 11-27-15Z" fill="#f3e5d0" opacity=".45"/>`;
  } else if (sample.kind === "hematite") {
    shape = `<path d="m54 154 18-51 35-16 20-37 37 25 43 2-17 42 13 42-48 15-33 24-37-15-41 4Z" fill="url(#${id}-a)"/><path d="m54 154 18-51 35-16 20 76-42 29-41 4Z" fill="url(#${id}-b)"/><path d="m107 87 20-37 37 25 43 2-17 42-48 10Z" fill="url(#${id}-c)"/><path d="m127 119 63-3 13 42-48 15-33 24Z" fill="url(#${id}-b)"/><path d="m77 111 29-18m65-7 29 9m-100 71 30-17" fill="none" stroke="#e5d9cd" stroke-opacity=".36" stroke-width="4"/>`;
  } else {
    shape = `<path d="m75 150 0-48 42 0 0 48Z" fill="url(#${id}-a)"/><path d="m75 102 30-24 43 1-31 23Z" fill="url(#${id}-c)"/><path d="m117 102 31-23 0 48-31 23Z" fill="url(#${id}-b)"/><path d="m132 166 0-56 49 0 0 56Z" fill="url(#${id}-a)"/><path d="m132 110 33-29 48 0-32 29Z" fill="url(#${id}-c)"/><path d="m181 110 32-29 0 55-32 30Z" fill="url(#${id}-b)"/><path d="m57 184 0-26 24-20 35 0 0 37-30 20Z" fill="url(#${id}-a)"/><path d="m57 158 24-20 35 0-26 20Z" fill="url(#${id}-c)"/><path d="m90 158 26-20 0 37-26 20Z" fill="url(#${id}-b)"/><path d="m84 113 27-6m33 26 28-8m-88 46 20-9" fill="none" stroke="#fff1bc" stroke-opacity=".5" stroke-width="3"/>`;
  }

  return `<svg class="${className}" viewBox="0 0 260 220" role="img" aria-label="${className ? "Sample " + sample.id : "Illustration of " + sample.name}"><defs><linearGradient id="${id}-a" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${light}"/><stop offset="1" stop-color="${mid}"/></linearGradient><linearGradient id="${id}-b" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${mid}"/><stop offset="1" stop-color="${dark}"/></linearGradient><linearGradient id="${id}-c" x1="0" y1="0" x2=".7" y2="1"><stop stop-color="${dark}"/><stop offset="1" stop-color="${light}"/></linearGradient></defs>${shape}</svg>`;
}

function renderSamples() {
  sampleList.innerHTML = samples.map((sample) => {
    const active = sample.id === selectedId;
    const identified = state[sample.id].identified;
    return `<button class="sample-button" type="button" data-sample="${sample.id}" aria-pressed="${active}" aria-label="Select sample ${sample.id}${identified ? ", identified as " + sample.name : ""}">
      <span class="sample-thumb">${mineralArt(sample, "thumb-art")}</span>
      <span class="sample-info"><strong>SAMPLE ${sample.id}</strong><small>${identified ? "IDENTIFIED" : "MYSTERY MINERAL"}</small></span>
      ${identified ? '<span class="sample-check" aria-hidden="true">✓</span>' : ""}
    </button>`;
  }).join("");
}

function renderTools() {
  hardnessContainer.innerHTML = hardnessTools.map((tool) => {
    const tested = Object.hasOwn(state[selectedId].tests, tool.id);
    return `<button class="tool-button" type="button" data-hardness="${tool.id}" aria-pressed="${tested}">
      ${tool.name}<span class="tool-level">MOHS ${tool.hardness}</span>
    </button>`;
  }).join("");

  for (const test of ["uv", "streak", "acid"]) {
    const button = document.querySelector(`#${test}-test`);
    button.setAttribute("aria-pressed", String(Object.hasOwn(state[selectedId].tests, test)));
    button.classList.toggle("has-result", Object.hasOwn(state[selectedId].tests, test));
  }
}

function renderObservations() {
  const tests = state[selectedId].tests;
  const entries = Object.entries(tests);
  observationList.innerHTML = entries.length
    ? entries.map(([key, result]) => `<article class="observation"><span class="observation-mark" aria-hidden="true">✓</span><div><strong>${result.title}</strong><p>${result.text}</p></div></article>`).join("")
    : '<div class="empty-note">Your journal is waiting for its first clue. Choose a test to get started.</div>';
  document.querySelector("#tests-count").textContent = entries.length ? `${entries.length} TEST${entries.length === 1 ? "" : "S"} COMPLETED` : "NO TESTS YET";
  feedback.textContent = "";
  feedback.classList.remove("is-correct");
}

function renderSelected() {
  const sample = samples.find((item) => item.id === selectedId);
  const identified = state[selectedId].identified;
  document.querySelector("#specimen-number").textContent = sample.id;
  document.querySelector("#journal-number").textContent = sample.id;
  document.querySelector("#specimen-status").textContent = identified ? sample.name.toUpperCase() : "UNKNOWN";
  document.querySelector("#specimen-status").classList.toggle("is-identified", identified);
  document.querySelector("#specimen-heading").textContent = identified ? sample.name : "A closer look";
  art.innerHTML = mineralArt(sample);
  art.setAttribute("aria-label", identified ? `Illustration of identified ${sample.name}` : `Illustration of mystery sample ${sample.id}`);
  guessSelect.value = identified ? sample.name : "";
  guessSelect.disabled = identified;
  document.querySelector("#identify-button").disabled = identified;
  renderSamples();
  renderTools();
  renderObservations();
}

function updateProgress() {
  const total = samples.filter((sample) => state[sample.id].identified).length;
  document.querySelector("#identified-count").textContent = total;
  document.querySelector("#progress-fill").style.width = `${(total / samples.length) * 100}%`;
}

function recordTest(key, title, text) {
  state[selectedId].tests[key] = { title, text };
  renderTools();
  renderObservations();
}

hardnessContainer.addEventListener("click", (event) => {
  const button = event.target.closest("[data-hardness]");
  if (!button) return;
  const tool = hardnessTools.find((item) => item.id === button.dataset.hardness);
  const sample = samples.find((item) => item.id === selectedId);
  const text = sample.hardness > tool.hardness
    ? `The sample scratches the ${tool.name.toLowerCase()} (Mohs ${tool.hardness}). It is harder than this tool.`
    : sample.hardness < tool.hardness
      ? `The ${tool.name.toLowerCase()} (Mohs ${tool.hardness}) scratches the sample. It is softer than this tool.`
      : `Neither produces a clear scratch. The sample and ${tool.name.toLowerCase()} have about the same hardness (Mohs ${tool.hardness}).`;
  recordTest(tool.id, `${tool.name} · MOHS ${tool.hardness}`, text);
  animateTest("hardness");
});

document.querySelector("#uv-test").addEventListener("click", () => {
  const sample = samples.find((item) => item.id === selectedId);
  recordTest("uv", testNames.uv, sample.uv);
  animateTest("uv");
});
document.querySelector("#streak-test").addEventListener("click", () => {
  const sample = samples.find((item) => item.id === selectedId);
  recordTest("streak", testNames.streak, `The powder leaves a ${sample.streak.toLowerCase()} streak on the plate.`);
  animateTest("streak");
});
document.querySelector("#acid-test").addEventListener("click", () => {
  const sample = samples.find((item) => item.id === selectedId);
  recordTest("acid", testNames.acid, sample.acid);
  animateTest("acid");
});

sampleList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-sample]");
  if (!button) return;
  selectedId = button.dataset.sample;
  renderSelected();
});

document.querySelector("#identify-button").addEventListener("click", () => {
  const guess = guessSelect.value;
  if (!guess) {
    feedback.textContent = "Choose a mineral before making your identification.";
    feedback.classList.remove("is-correct");
    guessSelect.focus();
    return;
  }
  const sample = samples.find((item) => item.id === selectedId);
  if (guess !== sample.name) {
    feedback.textContent = "Not quite. Review your clues and take another look.";
    feedback.classList.remove("is-correct");
    return;
  }
  state[selectedId].identified = true;
  feedback.textContent = `Correct — sample ${sample.id} is ${sample.name}.`;
  feedback.classList.add("is-correct");
  renderSelected();
  updateProgress();
  feedback.textContent = `Correct — sample ${sample.id} is ${sample.name}.`;
  feedback.classList.add("is-correct");
  if (samples.every((item) => state[item.id].identified)) showSplash(true);
});

splashStart.addEventListener("click", startGame);

const randomizedSamples = [...samples];
for (let index = randomizedSamples.length - 1; index > 0; index -= 1) {
  const swapIndex = Math.floor(Math.random() * (index + 1));
  [randomizedSamples[index], randomizedSamples[swapIndex]] = [randomizedSamples[swapIndex], randomizedSamples[index]];
}

for (const sample of randomizedSamples) {
  const option = document.createElement("option");
  option.value = sample.name;
  option.textContent = sample.name;
  guessSelect.append(option);
}

renderSelected();
updateProgress();
