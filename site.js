/* All site content lives here. Edit this file to change names, articles and so on. */
const SITE = {
  name: "Clear Sight",
  email: "Maryam.yari.one@gmail.com",
  tagline: "Clear, honest eye care information, and the tools I build along the way."
};

/* id: letters, digits and hyphens only.
   body items: a plain string is a paragraph, or one of
   {h:"Heading"}  {list:["item", "item"]}  {note:"callout text"}  {source:"source line"}  {small:"small print"} */
const ARTICLES = [
  { id: "eye-makeup", title: "Eye makeup and your ocular surface: what you should know", summary: "How makeup reaches the eye, which products carry the most risk, and simple habits that protect your eyes.", date: "2026-12-16", tag: "Eye makeup",
    body: [
      "Eye makeup is part of daily life for many people. But the skin of the eyelid and the surface of the eye are very delicate, and what we put on the lids can end up in the eye. A 2023 report by the Tear Film & Ocular Surface Society (TFOS) reviewed this topic. This article summarizes what it found.",
      {h: "How does makeup reach the eye?"},
      "With every blink, some of the makeup on the eyelid moves into the tear film. This is common, and it is why products meant “only for the skin” can still irritate the eye.",
      {h: "Mascara and eyeliner"},
      "Mascara is the product with the most reported problems. Its ingredients can travel onto the ocular surface with blinking, and if they build up on the edge of the eyelid, they may block the meibomian glands and contribute to dry eye. Other reported problems include small lumps under the eyelid, called mascaromas, as well as eyelash loss and allergic skin reactions. The wand can also scratch the cornea, and in some reports this injury was accompanied by an infected corneal ulcer. Mascara contains a lot of water, which makes it especially prone to microbial growth: in one study, it carried the widest variety of bacteria of any product tested.",
      "Eyeliner raises a similar concern. When it is applied to the inner edge of the eyelid, it is more likely to reach the ocular surface and the eyelid glands. In one study, glitter particles from an eyeliner could be found in the tear film about 10 minutes after use.",
      {h: "Eye shadow"},
      "Even powder eye shadow can become contaminated. In one study, 67% of 1,345 eye shadow samples taken from retail stores carried at least one type of microorganism, which is also why open “testers” in stores and salons are best avoided. Application itself matters too. In one case report, powder got under a LASIK flap that had been created 6.5 years earlier, and the doctor had to lift the flap to remove it. Keep your hands steady when applying makeup near the eye.",
      {h: "Brushes, sponges and removers"},
      "Brushes and sponges can harbor microbes. In a study of 100 beauty salon tools, every sampled tool carried <em>Staphylococcus aureus</em>. Washing brushes about once a week and sponges after each use with baby shampoo or a mild cleanser, then letting them dry, helps. If you are allergic to nickel, animal hair, or latex, check what your tools are made of.",
      "Removing makeup carries its own risks. All three common types of remover (oil-based, oil-free, and micellar) can migrate under the eyelid and increase tear evaporation, and oil-based ones reduce tear film stability the most. Waterproof makeup needs stronger removers, which are harsher on the eye. Rubbing the eyelids hard can also make dermatitis worse in people prone to eczema, so be gentle.",
      {h: "Simple habits that help"},
      {list: ["Don’t share makeup or tools.", "Avoid applying makeup to the inner edge of the eyelid.", "If you develop burning, redness, discharge, or eye pain, stop using makeup and see an eye doctor."]},
      {note: "<strong>Don’t wait:</strong> pain, blurred vision, or light sensitivity after something gets into your eye may signal corneal injury. See an eye doctor promptly."},
      {source: "Source: Sullivan DA, et al. TFOS Lifestyle: Impact of cosmetics on the ocular surface. <em>Ocul Surf.</em> 2023;29:77–130. <a href='https://doi.org/10.1016/j.jtos.2023.04.005' rel='noopener'>doi:10.1016/j.jtos.2023.04.005</a>"},
      {small: "This article does not replace an eye examination or medical advice."}
    ] },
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
