const icons = {
  book: '<path d="M3 5.5c3.4-.7 6.5 0 9 2.2 2.5-2.2 5.6-2.9 9-2.2v13c-3.4-.7-6.5 0-9 2-2.5-2-5.6-2.7-9-2z"/><path d="M12 8v12"/>',
  library: '<path d="M4 5h4v15H4zm6 0h3v15h-3zm5.5 1 3-1 3.5 14.2-3 1z"/>',
  heart: '<path d="M20.8 5.7a5.3 5.3 0 0 0-7.5 0L12 7l-1.3-1.3a5.3 5.3 0 1 0-7.5 7.5L12 22l8.8-8.8a5.3 5.3 0 0 0 0-7.5z" transform="translate(1 0) scale(.92)"/>',
  star: '<path d="m12 2.5 2.9 6 6.7 1-4.8 4.7 1.1 6.7-5.9-3.2-5.9 3.2 1.1-6.7-4.8-4.7 6.7-1z"/>',
  page: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 12h7m-7 4h6"/>',
  game: '<path d="M4 5h6c-1.5-4 5.5-4 4 0h5v5c-4-1.5-4 5.5 0 4v6H4v-6c4 1.5 4-5.5 0-4z"/>',
  expand: '<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5"/>',
  shrink: '<path d="M3 8h5V3m13 5h-5V3M3 16h5v5m13-5h-5v5"/>',
  left: '<path d="m14.5 5-7 7 7 7"/>',
  right: '<path d="m9.5 5 7 7-7 7"/>',
  check: '<path d="m4.5 12 5 5 10-11"/>',
  replay: '<path d="M4.5 10a8 8 0 1 1-.3 5M4 4v6h6"/>',
  speak: '<path d="M3 4h18v12H10l-5 4v-4H3z"/><path d="M7 8h10m-10 4h7"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>'
};
function icon(name, cls = "") {
  return `<svg aria-hidden="true" class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
}
document.querySelectorAll("[data-icon]").forEach(el => el.replaceWith(document.createRange().createContextualFragment(icon(el.dataset.icon))));
const main = document.getElementById("main");
document.querySelector(".skip").addEventListener("click", event => {
  event.preventDefault();
  main.focus();
});
const art = (book, page) => `assets/art/${book.id}-${page + 1}.webp`;
const stars = `<svg class="sparkle" viewBox="0 0 62 62" aria-hidden="true"><path d="M32 6c2 15 5 20 18 23-13 2-17 7-20 22-2-13-7-18-20-21C24 27 29 22 32 6Z" fill="#f8c34e" stroke="#936938" stroke-width="2.2"/><path d="M50 2c1 7 3 9 9 11-6 1-8 3-9 10-1-6-3-9-9-10 6-2 8-5 9-11Z" fill="#fff1b6"/></svg>`;
let memory = {};
try { memory = JSON.parse(sessionStorage.getItem("storybooth-session") || "{}") || {}; } catch { memory = {}; }
function save() {
  try { sessionStorage.setItem("storybooth-session", JSON.stringify(memory)); } catch { /* Reading also works without browser storage. */ }
}
function progress(book) {
  return memory[book.id] ??= { answer: null, order: [] };
}
function navigate(hash) {
  if (location.hash === hash) render();
  else location.hash = hash;
}
function stageTheme(book) {
  return `--book:${book.color};--tint:${book.tint}`;
}
function shelfCard(book) {
  return `<a class="book-card" href="#read/${book.id}/1" data-start="${book.id}" style="${stageTheme(book)}" aria-label="Read ${book.title}">
    <div class="cover"><img src="${art(book, 0)}" alt="${book.pages[0][1]}" width="640" height="640"><i class="binding" aria-hidden="true"></i><i class="ribbon" aria-hidden="true">${icon("star")}</i></div>
    <div class="card-body"><h3>${book.title}</h3><div class="book-meta"><span>${icon("page")}${book.pages.length} pages</span><i></i><span>${icon("game")}2 activities</span></div><span class="open-book">${icon("book")}</span></div>
  </a>`;
}
function home() {
  return `<div class="wrap home">
    <section class="hero" aria-labelledby="hero-title">
      <img class="hero-art" src="assets/art/read-with-mom.webp" width="1800" height="600" alt="A little girl reads a big book to her mom in a sunny meadow." fetchpriority="high">
      <div class="hero-wash"></div><div class="awning" aria-hidden="true"></div>
      <div class="hero-copy"><span class="ticket">${icon("sun")} Kindergarten 3</span>
      <h1 id="hero-title">Read with<br><em>Mom!</em>${stars}</h1>
      <p>Pick a big book and read it to Mom.<br> Then it’s her turn to play!</p>
      <a class="btn primary" href="#bookshelf">${icon("book")}Choose a book</a></div>
    </section>
    <section id="bookshelf" aria-labelledby="shelf-title"><div class="section-head"><div class="shelf-title"><span class="shelf-mark">${icon("library")}</span><h2 id="shelf-title" tabindex="-1">Our bookshelf</h2></div><span class="count">${books.length} big books</span></div>
    <div class="shelf-grid">${books.map(shelfCard).join("")}</div></section></div>`;
}
function guide() {
  return `<div class="wrap guide"><div class="guide-board"><div class="awning" aria-hidden="true"></div>
    <div class="guide-intro"><span class="round-icon">${icon("heart")}</span><h1>For moms</h1><p>Today, your child is the storyteller.</p></div>
    <div class="guide-steps">
      <section><span class="step-icon">${icon("book")}</span><h2>Pick a book</h2><p>Let your child choose a cover and turn the pages.</p></section>
      <section><span class="step-icon">${icon("speak")}</span><h2>Listen together</h2><p>Give your child time to read. If a word is tricky, look at the picture together.</p></section>
      <section><span class="step-icon">${icon("game")}</span><h2>Take your turn</h2><p>After the last page, answer a question and put three pictures in order. Ask your child to check your work!</p></section>
    </div><a class="btn primary" href="#bookshelf">${icon("book")}Choose a book</a></div></div>`;
}
function controls() {
  return `<div class="utility"><a href="#bookshelf" class="utility-link">${icon("library")}Bookshelf</a><button id="large-view" class="utility-link" type="button"></button></div>`;
}
let useTheater = false;
function isLarge() { return Boolean(document.fullscreenElement || useTheater); }
function refreshScreenButton() {
  const el = document.getElementById("large-view");
  if (el) {
    el.innerHTML = icon(isLarge() ? "shrink" : "expand") + (isLarge() ? "Exit big screen" : "Big screen");
    el.setAttribute("aria-pressed", String(isLarge()));
  }
  document.body.classList.toggle("big-screen", isLarge());
}
async function toggleScreen() {
  if (document.fullscreenElement) await document.exitFullscreen();
  else if (useTheater) useTheater = false;
  else {
    try {
      if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
      else useTheater = true;
    } catch { useTheater = true; }
  }
  refreshScreenButton();
}
document.addEventListener("fullscreenchange", refreshScreenButton);
function exitScreen() {
  useTheater = false;
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
  refreshScreenButton();
}
function reader(book, index) {
  const last = index === book.pages.length - 1;
  const [sentence, description, speaker] = book.pages[index];
  return `<div class="wrap reading" style="${stageTheme(book)}">${controls()}
    <div class="reader-title"><h1>${book.title}</h1><span class="page-counter">Page ${index + 1} of ${book.pages.length}</span></div>
    <article class="spread" aria-label="Story page ${index + 1}"><div class="picture-page"><img width="640" height="640" src="${art(book,index)}" alt="${description}"></div>
      <div class="words-page">${speaker ? `<span class="speaker">${icon("speak")} ${speaker}</span>` : `<div class="page-ornament" aria-hidden="true">${icon("star")}</div>`}<p class="sentence">${sentence}</p><span class="folio" aria-hidden="true">${index + 1}</span></div></article>
    <div class="turns"><button class="btn light" type="button" data-previous ${index === 0 ? "disabled" : ""}>${icon("left")}Back</button>
      <div class="dots" aria-hidden="true">${book.pages.map((_, i) => `<i class="${i === index ? "active" : ""}"></i>`).join("")}</div>
      <a class="btn primary" id="next" href="${last ? "#play/" + book.id + "/1" : "#read/" + book.id + "/" + (index + 2)}">${last ? icon("heart") + "Mom’s turn" : "Next page" + icon("right")}</a></div></div>`;
}
function sequenceCards(book, selected) {
  return [2, 0, 1].map(i => {
    const step = book.sequence[i], pos = selected.indexOf(i);
    return `<button type="button" class="seq-card ${pos >= 0 ? "chosen" : ""}" data-seq="${i}" aria-pressed="${pos >= 0}" ${pos >= 0 ? "disabled" : ""}>
      <img src="${art(book,step.page)}" alt="" width="350" height="350"><span class="seq-label">${step.label}</span>${pos >= 0 ? `<span class="choice-index">${pos+1}</span>` : ""}</button>`;
  }).join("");
}
function activity(book, task) {
  const state = progress(book);
  const first = task === 1;
  const success = first ? state.answer === book.answer : state.order.length === 3 && state.order.every((v,i) => v === i);
  const missed = first ? state.answer !== null && !success : state.order.length === 3 && !success;
  const prompt = first ? book.question : "What happened first, next, and last?";
  const feedback = first ? book.feedback : "Yes! You put the story in order.";
  const response = success ? feedback : missed ? (first ? "Try another answer, Mom." : "Let’s try again. Think about the first picture in the story.") : "";
  return `<div class="wrap activity" style="${stageTheme(book)}">${controls()}
    <div class="activity-header"><span class="ticket">${icon("heart")}Mom’s turn</span><span class="page-counter">Activity ${task} of 2</span></div>
    <article class="activity-board"><div class="activity-title"><span class="book-name">${book.title}</span><h1>${prompt}</h1>${first ? "" : "<p>Mom, tap the pictures in story order.</p>"}</div>
    ${first ? `<div class="answers">${book.options.map((v, i) => `<button type="button" class="answer ${state.answer === i ? (success ? "correct" : "try") : ""}" data-answer="${i}" ${success ? "disabled" : ""}>${v}${success && state.answer === i ? icon("check") : ""}</button>`).join("")}</div>` : `<div class="sequence">${sequenceCards(book,state.order)}</div>`}
    <div class="feedback ${success ? "positive" : ""}" role="status" aria-live="polite">${success ? icon("check") : ""}${response}</div>
    <div class="activity-actions">${!first && state.order.length && !success ? `<button class="btn light" type="button" data-retry>${icon("replay")}Start again</button>` : ""}
      ${success ? `<a class="btn primary" data-continue href="${first ? "#play/"+book.id+"/2" : "#done/"+book.id}">${first ? "Next activity" : "Finish"}</a>` : ""}</div></article>
    <a class="back-story" href="#read/${book.id}/1">${icon("book")}Look at the story</a></div>`;
}
function completed(book) {
  const lastPage = book.pages.length - 1;
  return `<div class="wrap ending" style="${stageTheme(book)}"><article class="end-board"><div class="awning" aria-hidden="true"></div>
    <img class="end-picture" src="${art(book, lastPage)}" width="320" height="320" alt="${book.pages[lastPage][1]}">
    <div class="end-text"><span class="ticket">${icon("check")}Story complete</span><h1>You did it together!</h1>
    <p>You read <strong>${book.title}</strong> to Mom. She finished both activities. Time for a high five!</p>
    <div class="end-actions"><a href="#bookshelf" class="btn primary" data-new-family>${icon("library")}Back to bookshelf</a><a href="#read/${book.id}/1" class="btn light" data-start="${book.id}">${icon("replay")}Read again</a></div></div></article></div>`;
}
let screen = {};
function render(moveFocus = true) {
  const [route = "", id, step] = location.hash.slice(1).split("/");
  if (id === "pip" && ["read", "play", "done"].includes(route)) {
    location.replace("#read/sam-pet/1");
    return;
  }
  const book = books.find(b => b.id === id);
  let content, title = "Storytime Booth", active = "books";
  screen = {route, book, step:Number(step)};
  if (book && route === "read" && Number.isInteger(screen.step) && screen.step >= 1 && screen.step <= book.pages.length) {
    content = reader(book, Number(step)-1);
    title = book.title + " · Page " + step;
    if (screen.step < book.pages.length) { const preload = new Image(); preload.src = art(book, screen.step); }
  } else if (book && route === "play" && ["1","2"].includes(step)) {
    if (step === "2" && progress(book).answer !== book.answer) { location.replace("#play/"+id+"/1"); return; }
    content = activity(book, Number(step)); title = "Mom’s turn · " + book.title;
  } else if (book && route === "done") {
    const state = progress(book);
    if (state.answer !== book.answer || state.order.join(",") !== "0,1,2") {location.replace("#play/"+id+"/1"); return;}
    content = completed(book); title = "Story complete · " + book.title; exitScreen();
  } else if (route === "moms") {
    content = guide(); title = "For moms"; active = "moms"; exitScreen();
  } else {
    content = home(); exitScreen();
  }
  document.title = title + " | Rawafid KG3";
  main.innerHTML = content;
  document.querySelectorAll("[data-nav]").forEach(link => {
    if (link.dataset.nav === active) link.setAttribute("aria-current","page");
    else link.removeAttribute("aria-current");
  });
  refreshScreenButton();
  if (!moveFocus) return;
  if (route === "bookshelf") {
    document.getElementById("shelf-title").focus({preventScroll:true});
    document.getElementById("bookshelf").scrollIntoView({block:"start"});
  } else {
    window.scrollTo(0,0);
    const heading = main.querySelector("h1");
    heading.tabIndex = -1; heading.focus({preventScroll:true});
  }
}
main.addEventListener("click", event => {
  const el = event.target.closest("a, button");
  if (!el) return;
  const book = screen.book;
  if (el.dataset.start) { delete memory[el.dataset.start]; save(); }
  if (el.hasAttribute("data-new-family")) { memory = {}; save(); }
  if (el.id === "large-view") { toggleScreen(); return; }
  if (el.hasAttribute("data-previous") && screen.step > 1) navigate("#read/" + book.id + "/" + (screen.step-1));
  if (el.hasAttribute("data-answer") || el.hasAttribute("data-seq") || el.hasAttribute("data-retry")) {
    const state = progress(book);
    if (el.hasAttribute("data-answer")) state.answer = Number(el.dataset.answer);
    if (el.hasAttribute("data-seq") && !state.order.includes(Number(el.dataset.seq))) state.order.push(Number(el.dataset.seq));
    if (el.hasAttribute("data-retry")) state.order = [];
    save(); render(false);
    const focus = main.querySelector("[data-continue]") || (el.hasAttribute("data-answer") ? main.querySelector('[data-answer="' + el.dataset.answer + '"]') : main.querySelector("[data-seq]:not(:disabled), [data-retry]"));
    if (focus) focus.focus({preventScroll:true});
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && useTheater) exitScreen();
  if (screen.route !== "read" || !screen.book || event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "ArrowRight") { event.preventDefault(); document.getElementById("next")?.click(); }
  if (event.key === "ArrowLeft") { event.preventDefault(); main.querySelector("[data-previous]")?.click(); }
});
window.addEventListener("hashchange", () => render());
render(Boolean(location.hash));
