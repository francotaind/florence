(function () {
  "use strict";
  const F = window.FLORENCE;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const kes = (n) => "KES " + Math.round(n).toLocaleString("en-KE");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const destById = Object.fromEntries(F.destinations.map((d) => [d.id, d]));
  const market = (o) => o.components.reduce((a, c) => a + c.kes, 0);
  const grad = (d) => `linear-gradient(135deg, ${d.grad[0]}, ${d.grad[1]})`;
  const srcLink = (id) => {
    const s = F.sources[id];
    if (!s) return "";
    return s.url ? `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.name)}</a>` : esc(s.name);
  };

  // Business details
  $$("[data-biz]").forEach((el) => {
    const v = F.business[el.dataset.biz] || "";
    el.textContent = v;
    if (el.dataset.href === "tel") el.href = "tel:" + v.replace(/\s/g, "");
    if (el.dataset.href === "mailto") el.href = "mailto:" + v;
  });
  $("#year").textContent = new Date().getFullYear();
  $("#fx").textContent = F.usdToKes;

  // Stats
  $("#stat-offers").textContent = F.offers.length;
  $("#stat-dest").textContent = F.destinations.length;
  $("#stat-from").textContent = kes(Math.min(...F.offers.map((o) => o.price)));

  // ---------- Offers ----------
  const FILTERS = [["", "All"], ["safari", "Safari"], ["beach", "Beach"], ["lakes", "Lakes"], ["fly", "Fly-in"], ["rail", "By SGR"], ["festive", "Festive"]];
  const state = { tag: "", dest: "" };

  function offerCard(o) {
    const d = destById[o.dest];
    const m = market(o);
    const save = m - o.price;
    const pct = Math.round((save / m) * 100);
    return `<article class="card offer">
      <div class="thumb" style="background:${grad(d)}">
        <span class="pill">${o.nights + 1} days / ${o.nights} night${o.nights > 1 ? "s" : ""}</span>
        ${o.badge ? `<span class="badge">${esc(o.badge)}</span>` : ""}
        <span class="thumb-name">${esc(d.name)}</span>
      </div>
      <div class="card-body">
        <h3>${esc(o.title)}</h3>
        <ul class="incl">${o.includes.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
        <div class="price-row">
          <div><s class="was">${kes(m)}</s><div class="now">${kes(o.price)}</div><small>per person sharing</small></div>
          <span class="save">Save ${pct}%<br><small>${kes(save)}</small></span>
        </div>
        <div class="card-actions">
          <button class="btn btn-ghost" data-breakdown="${o.id}">Price breakdown</button>
          <button class="btn" data-book="${o.id}">Book</button>
        </div>
      </div>
    </article>`;
  }

  function renderOffers() {
    const list = F.offers.filter((o) => (!state.tag || o.tags.includes(state.tag)) && (!state.dest || o.dest === state.dest));
    $("#offer-grid").innerHTML = list.map(offerCard).join("");
    $("#offer-empty").hidden = list.length > 0;
    $$("#chips .chip").forEach((c) => c.classList.toggle("on", c.dataset.tag === state.tag));
  }

  $("#chips").innerHTML = FILTERS.map(([v, l]) => `<button class="chip" data-tag="${v}">${l}</button>`).join("") +
    `<button class="chip chip-clear" id="clear-dest" hidden>✕ <span></span></button>`;
  $("#chips").addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    if (b.id === "clear-dest") { state.dest = ""; b.hidden = true; $("#hero-dest").value = ""; }
    else state.tag = b.dataset.tag;
    renderOffers();
  });

  function setDest(id) {
    state.dest = id;
    const c = $("#clear-dest");
    c.hidden = !id;
    if (id) $("span", c).textContent = destById[id].name;
  }

  // Hero search
  $("#hero-dest").insertAdjacentHTML("beforeend", F.destinations.map((d) => `<option value="${d.id}">${esc(d.name)}</option>`).join(""));
  $("#hero-search").addEventListener("submit", (e) => {
    e.preventDefault();
    setDest($("#hero-dest").value);
    state.tag = $("#hero-type").value;
    renderOffers();
    $("#offers").scrollIntoView({ behavior: "smooth" });
  });

  // ---------- Destinations ----------
  $("#dest-grid").innerHTML = F.destinations.map((d) => {
    const offers = F.offers.filter((o) => o.dest === d.id);
    const from = offers.length ? Math.min(...offers.map((o) => o.price)) : null;
    return `<article class="card dest" style="--g:${grad(d)}">
      <div class="dest-top"><h3>${esc(d.name)}</h3><span>${esc(d.region)}</span></div>
      <p>${esc(d.blurb)}</p>
      <p class="get">✈ ${esc(d.getThere)}</p>
      ${from ? `<button class="btn btn-light" data-dest="${d.id}">${offers.length} offer${offers.length > 1 ? "s" : ""} from ${kes(from)}</button>`
             : `<a class="btn btn-light" href="#contact">Tailor-made on request</a>`}
    </article>`;
  }).join("");
  $("#dest-grid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-dest]");
    if (!b) return;
    setDest(b.dataset.dest);
    state.tag = "";
    renderOffers();
    $("#offers").scrollIntoView({ behavior: "smooth" });
  });

  // ---------- Hotels ----------
  const hotelDests = [...new Set(F.hotels.map((h) => h.dest))];
  let hotelFilter = "";
  $("#hotel-chips").innerHTML = [["", "All"], ...hotelDests.map((id) => [id, destById[id].name])]
    .map(([v, l]) => `<button class="chip" data-h="${v}">${esc(l)}</button>`).join("");
  function renderHotels() {
    $("#hotel-table tbody").innerHTML = F.hotels.filter((h) => !hotelFilter || h.dest === hotelFilter).map((h) =>
      `<tr><td><b>${esc(h.name)}</b></td><td>${esc(destById[h.dest].name)}</td><td>${esc(h.tier)}</td><td>${esc(h.rate)}</td><td class="src">${srcLink(h.src)}</td></tr>`).join("");
    $$("#hotel-chips .chip").forEach((c) => c.classList.toggle("on", c.dataset.h === hotelFilter));
  }
  $("#hotel-chips").addEventListener("click", (e) => {
    const b = e.target.closest(".chip");
    if (!b) return;
    hotelFilter = b.dataset.h;
    renderHotels();
  });

  // ---------- Transport ----------
  $("#transport-grid").innerHTML = F.transport.map((t) => `<article class="card tp">
      <div class="tp-head"><h3>${esc(t.name)}</h3><span class="pill pill-dark">${esc(t.kind)}</span></div>
      <p class="muted">Base: ${esc(t.hub)}</p>
      <ul class="fares">${t.routes.map(([r, p]) => `<li><span>${esc(r)}</span><b>${kes(p)}</b></li>`).join("")}</ul>
      <p class="src">Source: ${srcLink(t.src)}</p>
    </article>`).join("");

  // ---------- Modal ----------
  const modal = $("#modal");
  function openModal(html) { $("#modal-body").innerHTML = html; modal.hidden = false; $(".modal-close").focus(); }
  function closeModal() { modal.hidden = true; }
  modal.addEventListener("click", (e) => { if (e.target === modal || e.target.closest(".modal-close")) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

  function breakdown(id) {
    const o = F.offers.find((x) => x.id === id);
    const m = market(o);
    openModal(`<h3 id="modal-title">${esc(o.title)}: price breakdown</h3>
      <table class="table small"><tbody>
        ${o.components.map((c) => `<tr><td>${esc(c.label)}<div class="src">${srcLink(c.src)}</div></td><td class="num">${kes(c.kes)}</td></tr>`).join("")}
        <tr class="tot"><td>Booking it yourself</td><td class="num">${kes(m)}</td></tr>
        <tr class="best"><td>Florence price</td><td class="num">${kes(o.price)}</td></tr>
        <tr><td>You save</td><td class="num">${kes(m - o.price)} (${Math.round((1 - o.price / m) * 100)}%)</td></tr>
      </tbody></table>
      <p class="fine">Per person sharing, Kenyan citizen rate. "Benchmark" lines are published package prices from other Kenyan operators.</p>
      <button class="btn" data-book="${o.id}">Book this offer</button>`);
  }

  function book(id) {
    closeModal();
    $("#e-offer").value = id;
    $("#b-offer").value = id;
    updateQuote();
    $("#contact").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => $("#enquiry [name=name]").focus({ preventScroll: true }), 500);
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-breakdown],[data-book]");
    if (!b) return;
    if (b.dataset.breakdown) breakdown(b.dataset.breakdown);
    else book(b.dataset.book);
  });

  // ---------- Trip builder ----------
  const offerOpts = F.offers.map((o) => `<option value="${o.id}">${esc(o.title)} (${kes(o.price)})</option>`).join("");
  $("#b-offer").innerHTML = offerOpts;
  $("#e-offer").innerHTML = `<option value="">Custom trip</option>` + offerOpts;

  function fillHotels() {
    const o = F.offers.find((x) => x.id === $("#b-offer").value);
    const hs = F.hotels.filter((h) => h.dest === o.dest && h.pps);
    $("#b-hotel").innerHTML = hs.length
      ? hs.map((h, i) => `<option value="${F.hotels.indexOf(h)}">${esc(h.name)} (${kes(h.pps * (1 - F.extraNightDiscountPct / 100))}/night pps)</option>`).join("")
      : `<option value="">Ask us for extra nights here</option>`;
    $("#b-hotel").disabled = !hs.length;
    if (!hs.length) $("#b-nights").value = 0;
    $("#b-nights").disabled = !hs.length;
  }

  function updateQuote() {
    const o = F.offers.find((x) => x.id === $("#b-offer").value);
    const nights = Math.max(0, Math.min(10, +$("#b-nights").value || 0));
    const pax = Math.max(1, Math.min(40, +$("#b-pax").value || 1));
    const h = F.hotels[$("#b-hotel").value];
    const nightPps = h && h.pps ? h.pps * (1 - F.extraNightDiscountPct / 100) : 0;
    const perPerson = o.price + nights * nightPps;
    const g = F.groupDiscounts.find((x) => pax >= x.min);
    const groupPct = g ? g.pct : 0;
    const pp = perPerson * (1 - groupPct / 100);
    const total = pp * pax;
    const marketTotal = (market(o) + nights * (h && h.pps ? h.pps : 0)) * pax;
    $("#quote").innerHTML = `
      <div class="q-line"><span>${esc(o.title)}</span><b>${kes(o.price)}</b></div>
      ${nights ? `<div class="q-line"><span>${nights} extra night${nights > 1 ? "s" : ""} at ${esc(h.name)}</span><b>${kes(nights * nightPps)}</b></div>` : ""}
      ${groupPct ? `<div class="q-line good"><span>Group discount (${pax} travellers)</span><b>−${groupPct}%</b></div>` : `<div class="q-line muted"><span>Groups of 4+ get 5% off, 8+ get 8% off</span></div>`}
      <div class="q-line"><span>Per person</span><b>${kes(pp)}</b></div>
      <div class="q-total"><span>Total for ${pax}</span><b>${kes(total)}</b></div>
      <div class="q-line good"><span>Saving against booking it yourself</span><b>${kes(marketTotal - total)}</b></div>
      <button class="btn" data-book="${o.id}">Enquire about this trip</button>`;
  }
  $("#b-offer").addEventListener("change", () => { fillHotels(); updateQuote(); });
  $("#builder-form").addEventListener("input", updateQuote);
  fillHotels();
  updateQuote();

  // ---------- Enquiry ----------
  $("#enquiry").addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const o = F.offers.find((x) => x.id === fd.get("offer"));
    const lines = [
      `Hello ${F.business.name}, I'd like to book:`,
      `Package: ${o ? `${o.title} (${kes(o.price)} pp)` : "Custom trip"}`,
      `Travel date: ${fd.get("date") || "flexible"}`,
      `Travellers: ${fd.get("pax")}`,
      `Residency: ${fd.get("residency")}`,
      `Name: ${fd.get("name")}`,
      `Contact: ${fd.get("contact")}`,
      fd.get("notes") ? `Notes: ${fd.get("notes")}` : "",
    ].filter(Boolean).join("\n");
    const wa = (F.business.whatsapp || "").replace(/\D/g, "");
    const url = wa
      ? `https://wa.me/${wa}?text=${encodeURIComponent(lines)}`
      : `mailto:${F.business.email}?subject=${encodeURIComponent("Booking enquiry: " + (o ? o.title : "Custom trip"))}&body=${encodeURIComponent(lines)}`;
    window.open(url, "_blank");
  });

  // ---------- Footer sources ----------
  $("#source-list").innerHTML = Object.keys(F.sources).map((k) => `<li>${srcLink(k)}</li>`).join("");

  // ---------- Mobile menu ----------
  const mb = $(".menu-btn");
  mb.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    mb.setAttribute("aria-expanded", open);
  });
  $$(".links a").forEach((a) => a.addEventListener("click", () => document.body.classList.remove("menu-open")));

  renderOffers();
  renderHotels();
})();
