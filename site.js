/* All site content lives here. Edit this file to change names, articles and so on. */
const SITE = {
  name: "Clear Sight",
  email: "Maryam.yari.one@gmail.com",
  tagline: "Clear, honest eye care information, and the tools I build along the way."
};

/* id: letters, digits and hyphens only. body: paragraphs, or {h:"Heading"} for a heading. */
const ARTICLES = [
  { id: "oct-scan", title: "What does an OCT scan actually tell you?", summary: "A plain-language guide to the scan and what the results mean.", date: "2026-11-02", tag: "Diagnostics",
    body: ["An OCT scan takes a cross-section picture of the back of your eye, much like an ultrasound but using light.", {h: "What it shows"}, "It measures the thickness of the retina and the health of the optic nerve, which helps detect problems long before symptoms appear.", {h: "Is it safe?"}, "The scan is quick, painless and does not touch your eye."] },
  { id: "eye-strain", title: "Digital eye strain: what helps and what does not", summary: "Evidence-based habits for people who work on screens.", date: "2026-10-15", tag: "Daily habits",
    body: ["Long hours on screens reduce how often we blink, and that is the main reason eyes feel dry and tired.", {h: "What helps"}, "Look at something far away every twenty minutes, blink fully, and keep the screen slightly below eye level."] },
  { id: "astigmatism", title: "Understanding astigmatism", summary: "Why vision looks stretched or blurred, and how it is corrected.", date: "2026-09-20", tag: "Refraction",
    body: ["Astigmatism means the front of the eye is shaped more like a rugby ball than a football, so light focuses at two different points.", {h: "How it is corrected"}, "Glasses, toric contact lenses or, in some cases, surgery can bring the image back into focus."] }
];

/* Professional material, shared only on request. No file links on purpose. */
const CLINICAL = [
  { title: "Differential diagnosis of ocular symptoms", summary: "Symptom-based guideline covering ocular and systemic causes.", type: "Guideline" },
  { title: "Guideline-based patching for pediatric amblyopia", summary: "Treatment logic by age, refraction, acuity and deviation.", type: "Clinical note" },
  { title: "Screen-associated dry eye: narrative review", summary: "Mechanisms, assessment and management.", type: "Review" }
];

/* status: "live" shows an Open link (url), anything else shows In progress. */
const TOOLS = [
  { title: "Color vision screening", summary: "A quick browser-based screening plate test.", url: "#", status: "soon" },
  { title: "Astigmatism dial", summary: "A clock-dial chart to check axis and blur direction.", url: "#", status: "soon" },
  { title: "Amblyopia treatment guide", summary: "Enter patient data, get a guideline-based patching plan.", url: "#", status: "soon" }
];

/* ---------- shared header, footer and lists ---------- */
const $ = id => document.getElementById(id);
const mark = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="4.2" fill="currentColor"/></svg>';
const nav = [["articles", "Articles"], ["clinical", "Clinical library"], ["tools", "Tools"], ["contact", "Contact"]];
const fmt = d => new Date(d + "T12:00:00").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
const page = document.body.dataset.page || "";

$("header").innerHTML = '<div class="wrap bar"><a class="brand" href="index.html#home">' + mark + '<span>' + SITE.name + '</span></a><nav id="nav" aria-label="Main">' +
  nav.map(n => '<a href="index.html#' + n[0] + '" data-v="' + n[0] + '"' + (page === n[0] ? ' aria-current="page"' : '') + '>' + n[1] + '</a>').join("") + '</nav></div>';

$("footer").innerHTML = '<div class="wrap"><div class="fbox"><div><h3>Questions, or want access to the clinical library?</h3><p>Send an email and I will get back to you.</p></div>' +
  '<a class="mailbox" href="mailto:' + SITE.email + '"><b>' + SITE.email + '</b><span>Write to me</span></a></div>' +
  '<div class="fbar"><p>\u00a9 ' + new Date().getFullYear() + ' ' + SITE.name + '</p><nav aria-label="Footer">' +
  nav.map(n => '<a href="index.html#' + n[0] + '">' + n[1] + '</a>').join("") + '</nav></div>' +
  '<p class="note">Information on this site is educational and does not replace an eye examination.</p></div>';

if ($("tagline")) $("tagline").textContent = SITE.tagline;

document.querySelectorAll("[data-articles]").forEach(el => {
  const limit = parseInt(el.dataset.articles, 10) || ARTICLES.length;
  el.innerHTML = [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date)).slice(0, limit).map(a =>
    '<li><a href="article.html?id=' + a.id + '"><h3>' + a.title + '</h3><p>' + a.summary + '</p><span class="meta">' + a.tag + ', ' + fmt(a.date) + '</span></a></li>').join("");
});

const cl = document.querySelector("[data-clinical]");
if (cl) cl.innerHTML = CLINICAL.map(c => {
  const s = encodeURIComponent("Access request: " + c.title);
  const b = encodeURIComponent("Hello,\n\nI would like access to \"" + c.title + "\".\n\nName:\nProfession and workplace:\nReason for request:\n");
  return '<li><div><h3>' + c.title + '</h3><p>' + c.summary + '</p><span class="meta">' + c.type + '</span></div><a class="btn" href="mailto:' + SITE.email + '?subject=' + s + '&body=' + b + '">Request access</a></li>';
}).join("");

const tl = document.querySelector("[data-tools]");
if (tl) tl.innerHTML = TOOLS.map(t =>
  '<li><div><h3>' + t.title + '</h3><p>' + t.summary + '</p></div>' +
  (t.status === "live" ? '<a class="btn" href="' + t.url + '">Open</a>' : '<span class="meta">In progress</span>') + '</li>').join("");

/* Contact form: opens the visitor's email app, addressed to SITE.email */
if ($("cform")) {
  $("cform").addEventListener("submit", e => {
    e.preventDefault();
    const f = e.target;
    const subject = encodeURIComponent("Message from the website");
    const body = encodeURIComponent(f.msg.value + "\n\n" + f.nm.value + "\n" + f.em.value);
    location.href = "mailto:" + SITE.email + "?subject=" + subject + "&body=" + body;
  });
  $("direct").href = "mailto:" + SITE.email;
  $("direct").textContent = SITE.email;
}
