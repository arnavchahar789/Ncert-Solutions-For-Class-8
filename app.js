// NCERT Class 8 - vanilla JS app

const subjects = [
  { key: "mathematics", name: "Mathematics", emoji: "\u{1F4D0}" },
  { key: "science",     name: "Science",     emoji: "\u{1F9EA}" },
  { key: "english",     name: "English",     emoji: "\u{1F4D6}" },
  { key: "history",     name: "History",     emoji: "\u{1F4DD}" },
  { key: "geography",   name: "Geography",   emoji: "\u{1F30D}" },
  { key: "civics",      name: "Civics",      emoji: "\u{1F3DB}\u{FE0F}" },
  { key: "hindi",       name: "हिंदी",        emoji: "\u{1F4D2}" },
  { key: "sanskrit",    name: "Sanskrit",    emoji: "\u{1F4DC}" },
];

const chapters = {
  science: [
    "Crop Production and Management","Microorganisms: Friend and Foe","Coal and Petroleum",
    "Combustion and Flame","Conservation of Plants and Animals","Reproduction in Animals",
    "Reaching the Age of Adolescence","Force and Pressure","Friction","Sound",
    "Chemical Effects of Electric Current","Some Natural Phenomena","Light",
  ],
  english: [
    "The Best Christmas Present in the World","The Tsunami","Glimpses of the Past",
    "Bepin Choudhury's Lapse of Memory","The Summit Within","This is Jody's Fawn",
    "A Visit to Cambridge","A Short Monsoon Diary",
  ],
  englishpoem: [
    "The Ant and the Cricket","Geography Lesson","The Last Bargain","The School Boy",
    "On the Grasshopper and Cricket",
  ],
  history: [
    "How, When and Where","From Trade to Territory","Ruling the Countryside",
    "Tribals, Dikus and the Vision of a Golden Age","When People Rebel",
    "Civilising the Native, Educating the Nation","Women, Caste and Reform",
    "The Making of the National Movement",
  ],
  geography: [
    "Resources","Land, Soil, Water, Natural Vegetation and Wildlife Resources",
    "Agriculture","Industries","Human Resources",
  ],
  civics: [
    "The Indian Constitution","Understanding Secularism","Parliament and the Making of Laws",
    "Judiciary","Understanding Marginalisation","Confronting Marginalisation",
    "Public Facilities","Law and Social Justice",
  ],
  hindi: [
    "लाख की चूड़ियाँ","बस की यात्रा","दीवानों की हस्ती","भगवान के डाकिए",
    "क्या निराश हुआ जाए","यह सबसे कठिन समय नहीं","कबीर की साखियाँ","सुदामा चरित",
    "जहाँ पहिया है","अकबरी लोटा","सूरदास के पद","पानी की कहानी","बाज और साँप",
  ],
  sanskrit: [
    "सुभाषितानि","बिलस्य वाणी न कदापि मे श्रुता","डिजिटलभारतम्",
    "सदैव पुरतो निधेहि चरणम्","कण्टकेनैव कण्टकम्","गृहं शून्यं सुतां विना",
    "भारतजनताऽहम्","संसारसागरस्य नायकाः","सप्तभगिन्यः","नीतिनवनीतम्",
    "सावित्री बाई फुले","कः रक्षति कः रक्षितः","क्षितौ राजते भारतस्वर्णभूमिः","आर्यभटः",
  ],
};

const plans = [
  ["1 - Month Premium", "\u20B970.00"],
  ["6 - Months Premium", "\u20B9150.00"],
  ["1 - Year Premium", "\u20B9200.00"],
];

let currentSubject = "science";

// ---------- render ----------
function renderSubjects(){
  const grid = document.getElementById("subjectsGrid");
  grid.innerHTML = "";
  subjects.forEach(s => {
    const b = document.createElement("button");
    b.className = "subject-card";
    b.innerHTML = `<span class="emoji">${s.emoji}</span><span class="label">${s.name}</span>`;
    // Mathematics routes through its own module; all others use shared openSubject()
    if (s.key === "mathematics") {
      b.addEventListener("click", () => MathModule.openSubject());
    } else {
      b.addEventListener("click", () => openSubject(s.key));
    }
    grid.appendChild(b);
  });
}

const knownCounts = {
  hindi:    {1:4,2:3,3:2,4:3,5:5,6:3,7:3,8:3,9:5,10:4,11:3,12:3,13:3},
  english:  {1:2,2:2,3:3,4:2,5:3,6:1,7:5,8:4},
  sanskrit: {1:4,2:5,3:4,4:6,5:5,6:3,7:4,8:3,9:4,10:4,11:3,12:2,13:3,14:3},
  science:  {1:7,2:4,3:4,4:5,5:10,6:8,7:7,8:5,9:4,10:7,11:5,12:4,13:9},
  civics:   {1:3,2:3,3:3,4:4,5:3,6:2,7:4,8:4},
  geography:{1:2,2:3,3:3,4:3,5:3},
  history:  {1:2,2:4,3:4,4:3,5:3,6:3,7:5,8:4},
  englishpoem:{1:2,2:2,3:2,4:2},
};

function probeImage(src){
  return new Promise(res => {
    const img = new Image();
    img.onload = () => res(true);
    img.onerror = () => res(false);
    img.src = src;
  });
}

async function openChapter(chapter, index, subjectOverride){
  const chNum = index + 1;
  const folder = subjectOverride || currentSubject;
  let images = [];
  const known = knownCounts[folder] && knownCounts[folder][chNum];
  if (known){
    for (let i=1;i<=known;i++) images.push(`${folder}/ch${chNum}/p-${i}.jpg`);
  } else {
    const checks = await Promise.all(
      Array.from({length:30},(_,i)=>probeImage(`${folder}/ch${chNum}/p-${i+1}.jpg`))
    );
    let count = 0;
    for (const ok of checks){ if (ok) count++; else break; }
    for (let i=1;i<=count;i++) images.push(`${folder}/ch${chNum}/p-${i}.jpg`);
  }
  if (images.length === 0){
    showToast(chapter + " solutions coming soon");
    return;
  }
  const titleEl = document.getElementById("viewerTitle");
  if (titleEl) titleEl.textContent = chapter;
  const scroll = document.getElementById("viewerScroll");
  scroll.innerHTML = "";
  images.forEach((src,i) => {
    const slide = document.createElement("div");
    slide.className = "viewer-slide";
    slide.innerHTML = `<img src="${src}" alt="Page ${i+1}" loading="eager" decoding="sync"/><div class="viewer-page-num">${i+1} / ${images.length}</div>`;
    scroll.appendChild(slide);
  });
  scroll.scrollTop = 0;
  showPage("viewer");
}

function renderChapters(key){
  currentSubject = key;
  const subject = subjects.find(s => s.key === key);
  document.getElementById("subjectTitle").textContent = subject.name;
  const list = document.getElementById("chaptersList");
  list.innerHTML = "";

  if (key === "english") {
    // --- Honeydew section heading ---
    const h1 = document.createElement("div");
    h1.className = "section-heading";
    h1.textContent = "Honeydew";
    list.appendChild(h1);

    // Honeydew prose chapters
    chapters["english"].forEach((c, i) => {
      const b = document.createElement("button");
      b.className = "option-card";
      b.textContent = `${i+1}. ${c}`;
      b.addEventListener("click", () => openChapter(c, i));
      list.appendChild(b);
    });

    // --- Poem section heading ---
    const h2 = document.createElement("div");
    h2.className = "section-heading";
    h2.textContent = "Poem";
    list.appendChild(h2);

    // Poem chapters
    chapters["englishpoem"].forEach((c, i) => {
      const b = document.createElement("button");
      b.className = "option-card";
      b.textContent = `${i+1}. ${c}`;
      b.addEventListener("click", () => openChapter(c, i, "englishpoem"));
      list.appendChild(b);
    });

  } else {
    chapters[key].forEach((c, i) => {
      const b = document.createElement("button");
      b.className = "option-card";
      b.textContent = `${i+1}. ${c}`;
      b.addEventListener("click", () => openChapter(c, i));
      list.appendChild(b);
    });
  }
}

function renderPremium(){
  const list = document.getElementById("premiumList");
  list.innerHTML = "";
  plans.forEach(([name, price]) => {
    const card = document.createElement("div");
    card.className = "premium-card";
    card.innerHTML = `
      <h2>${name}</h2>
      <div class="feature"><span class="yes">\u2713</span><span>No ads in the app</span></div>
      <div class="feature"><span class="yes">\u2713</span><span>Access all premium content</span></div>
      <div class="feature"><span class="no">\u00D7</span><span>Download/Print PDFs of our contents and use offline</span></div>
      <div class="price">${price}</div>
      <button class="buy">BUY NOW</button>
    `;
    card.querySelector(".buy").addEventListener("click", () => showToast("Demo purchase screen"));
    list.appendChild(card);
  });
}

// ---------- navigation ----------
function showPage(name){
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  document.getElementById("page-" + name).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openSubject(key){
  renderChapters(key);
  showPage("subject");
}

function checkForUpdates(){
  const title = document.getElementById("updateTitle");
  const text  = document.getElementById("updateText");
  if (!title || !text) return;
  title.textContent = "Checking…";
  text.textContent  = "Please wait while we check for the latest version.";
  setTimeout(() => {
    title.textContent = "✔️ You are up to date!";
    text.textContent  = "Version 2.0.0 is the latest version. No update is needed right now.";
  }, 1800);
}

// ---------- drawer ----------
function openDrawer(){
  document.getElementById("drawer").classList.add("open");
  document.getElementById("drawerScrim").classList.add("open");
}
function closeDrawer(){
  document.getElementById("drawer").classList.remove("open");
  document.getElementById("drawerScrim").classList.remove("open");
}

// ---------- dialog ----------
function openDialog(){
  document.getElementById("notifyDialog").classList.add("open");
  document.getElementById("dialogScrim").classList.add("open");
}
function closeDialog(){
  document.getElementById("notifyDialog").classList.remove("open");
  document.getElementById("dialogScrim").classList.remove("open");
}

// ---------- toast ----------
let toastTimer;
function showToast(text){
  const el = document.getElementById("toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 1700);
}

// ---------- wire up ----------
document.addEventListener("DOMContentLoaded", () => {
  renderSubjects();
  renderPremium();

  document.getElementById("openDrawer").addEventListener("click", openDrawer);
  document.getElementById("drawerScrim").addEventListener("click", closeDrawer);

  document.querySelectorAll("[data-go]").forEach(el => {
    el.addEventListener("click", () => showPage(el.dataset.go));
  });

  document.querySelectorAll("[data-drawer-go]").forEach(el => {
    el.addEventListener("click", () => {
      closeDrawer();
      showPage(el.dataset.drawerGo);
      if (el.dataset.drawerGo === "updates") checkForUpdates();
    });
  });

  document.querySelectorAll("[data-toast]").forEach(el => {
    el.addEventListener("click", () => showToast(el.dataset.toast));
  });

  document.getElementById("dialogScrim").addEventListener("click", closeDialog);
  document.getElementById("allowBtn").addEventListener("click", closeDialog);
  document.getElementById("denyBtn").addEventListener("click", closeDialog);

  setTimeout(openDialog, 800);
});
