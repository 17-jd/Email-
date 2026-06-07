/* Job Search Command Center — front-end logic (vanilla JS, no build step). */
(function () {
  "use strict";

  var D = window.APP_DATA || {};
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var content = $("#content");

  /* ---------- small helpers ---------- */
  function el(html) { var t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstChild; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function enc(s) { return encodeURIComponent(String(s == null ? "" : s)); }
  function linkedinJobs(role) { return "https://www.linkedin.com/jobs/search/?keywords=" + enc(role + " new grad") + "&f_E=2"; }
  function googleJobs(role) { return "https://www.google.com/search?q=" + enc('"' + role + '" new grad jobs site:lever.co OR site:greenhouse.io OR site:myworkdayjobs.com'); }
  function linkedinRecruiters(company) { return "https://www.linkedin.com/search/results/people/?keywords=" + enc(company + " university recruiter"); }

  function toast(msg) {
    var t = $("#toast") || document.body.appendChild(el('<div class="toast" id="toast"></div>'));
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._t); t._t = setTimeout(function () { t.classList.remove("show"); }, 1800);
  }

  /* ---------- view metadata ---------- */
  var VIEWS = {
    roles:     { title: "Top 50 Roles", sub: "The roles MS grads actually get hired into — skills, pay ranges, one-click search." },
    employers: { title: "Major Employers", sub: "Official careers pages and university / new-grad program links. Verified, public sources." },
    resources: { title: "Job Boards & Resources", sub: "Where new-grad roles are actually posted." },
    playbook:  { title: "Outreach Playbook", sub: "How to find and contact a recruiter the right way — no scraping, no spam." },
    templates: { title: "Outreach Templates", sub: "Copy, then personalize every [bracket]. One tailored message beats a hundred generic ones." },
    tracker:   { title: "My Outreach Tracker", sub: "Your personal contact database — saved in this browser. Export to CSV anytime." },
  };

  /* ============================ RENDERERS ============================ */

  function renderRoles() {
    var cats = ["All"].concat(uniq(D.roles.map(function (r) { return r.category; })));
    var state = { q: "", cat: "All" };

    content.innerHTML =
      '<div class="toolbar">' +
        '<label class="search"><span>🔎</span><input id="roleSearch" type="search" placeholder="Search roles or skills…" /></label>' +
        '<div class="chips" id="roleChips">' + cats.map(function (c) {
          return '<button class="chip' + (c === "All" ? " active" : "") + '" data-cat="' + esc(c) + '">' + esc(c) + "</button>";
        }).join("") + "</div>" +
      "</div>" +
      '<div class="count-note" id="roleCount"></div>' +
      '<div class="grid" id="roleGrid" style="margin-top:14px"></div>';

    function draw() {
      var q = state.q.toLowerCase();
      var list = D.roles.filter(function (r) {
        var inCat = state.cat === "All" || r.category === state.cat;
        var inQ = !q || r.title.toLowerCase().indexOf(q) >= 0 ||
          (r.skills || []).join(" ").toLowerCase().indexOf(q) >= 0;
        return inCat && inQ;
      });
      $("#roleCount").textContent = list.length + " role" + (list.length === 1 ? "" : "s");
      $("#roleGrid").innerHTML = list.map(roleCard).join("") ||
        '<div class="empty"><div class="big">🤷</div>No roles match that search.</div>';
    }

    function roleCard(r) {
      return '<article class="card">' +
        '<div class="card-top"><h3>' + esc(r.title) + '</h3><span class="tag">' + esc(r.category) + "</span></div>" +
        '<div class="salary">' + esc(r.salary) + ' <span style="color:var(--text-soft);font-weight:500;font-size:12px">est. total comp</span></div>' +
        '<div class="skills">' + (r.skills || []).map(function (s) { return '<span class="skill">' + esc(s) + "</span>"; }).join("") + "</div>" +
        '<div class="card-actions">' +
          '<a class="btn primary sm" target="_blank" rel="noopener" href="' + linkedinJobs(r.title) + '">LinkedIn jobs</a>' +
          '<a class="btn sm" target="_blank" rel="noopener" href="' + googleJobs(r.title) + '">More boards</a>' +
          '<button class="btn ghost sm" data-add-role="' + esc(r.title) + '">+ Track</button>' +
        "</div></article>";
    }

    $("#roleSearch").addEventListener("input", function (e) { state.q = e.target.value; draw(); });
    $("#roleChips").addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      state.cat = b.dataset.cat;
      [].forEach.call(this.children, function (c) { c.classList.toggle("active", c === b); });
      draw();
    });
    $("#roleGrid").addEventListener("click", function (e) {
      var b = e.target.closest("[data-add-role]"); if (!b) return;
      openTrackerModal({ role: b.dataset.addRole });
    });
    draw();
  }

  function renderEmployers() {
    content.innerHTML =
      '<p class="lede">Apply through these official channels first, then find the right recruiter on LinkedIn. ' +
      'Always confirm a link still resolves — companies move their careers sites occasionally.</p>' +
      '<div class="toolbar"><label class="search"><span>🔎</span>' +
      '<input id="coSearch" type="search" placeholder="Search employers…" /></label></div>' +
      '<div class="grid" id="coGrid" style="margin-top:14px"></div>';

    function draw(q) {
      q = (q || "").toLowerCase();
      var list = D.companies.filter(function (c) {
        return !q || c.name.toLowerCase().indexOf(q) >= 0 || c.sector.toLowerCase().indexOf(q) >= 0;
      });
      $("#coGrid").innerHTML = list.map(coCard).join("") ||
        '<div class="empty"><div class="big">🤷</div>No employers match.</div>';
    }

    function coCard(c) {
      return '<article class="card">' +
        '<div class="card-top"><h3>' + esc(c.name) + '</h3><span class="tag">' + esc(c.sector) + "</span></div>" +
        '<div class="card-actions">' +
          '<a class="btn primary sm" target="_blank" rel="noopener" href="' + esc(c.careers) + '">Careers</a>' +
          (c.students ? '<a class="btn sm" target="_blank" rel="noopener" href="' + esc(c.students) + '">New-grad program</a>' : "") +
          '<a class="btn sm" target="_blank" rel="noopener" href="' + linkedinRecruiters(c.name) + '">Find recruiters</a>' +
          '<button class="btn ghost sm" data-add-co="' + esc(c.name) + '" data-src="' + esc(c.careers) + '">+ Track</button>' +
        "</div></article>";
    }

    $("#coSearch").addEventListener("input", function (e) { draw(e.target.value); });
    $("#coGrid").addEventListener("click", function (e) {
      var b = e.target.closest("[data-add-co]"); if (!b) return;
      openTrackerModal({ company: b.dataset.addCo, source: b.dataset.src });
    });
    draw("");
  }

  function renderResources() {
    content.innerHTML = '<div class="grid">' + D.resources.map(function (r) {
      return '<article class="card">' +
        '<div class="card-top"><h3>' + esc(r.name) + "</h3></div>" +
        '<p style="margin:0;color:var(--text-soft);font-size:14px">' + esc(r.note) + "</p>" +
        '<div class="card-actions"><a class="btn primary sm" target="_blank" rel="noopener" href="' + esc(r.url) + '">Open ↗</a></div>' +
        "</article>";
    }).join("") + "</div>";
  }

  function renderPlaybook() {
    content.innerHTML = '<div class="steps">' + D.outreachGuide.map(function (s, i) {
      return '<div class="step"><div class="step-num">' + (i + 1) + "</div><div><h3>" +
        esc(s.step.replace(/^\d+\.\s*/, "")) + "</h3><p>" + esc(s.detail) + "</p></div></div>";
    }).join("") + "</div>";
  }

  function renderTemplates() {
    content.innerHTML = '<div class="tpl-list" id="tplList">' + D.templates.map(function (t, i) {
      return '<div class="tpl"><div class="tpl-head"><div><h3>' + esc(t.name) +
        '</h3><span class="channel">' + esc(t.channel) + "</span></div>" +
        '<button class="btn sm" data-copy="' + i + '">Copy</button></div>' +
        "<pre>" + esc(t.body) + "</pre></div>";
    }).join("") + "</div>";

    $("#tplList").addEventListener("click", function (e) {
      var b = e.target.closest("[data-copy]"); if (!b) return;
      var text = D.templates[+b.dataset.copy].body;
      navigator.clipboard.writeText(text).then(function () { toast("Template copied"); },
        function () { toast("Copy failed — select the text manually"); });
    });
  }

  /* ============================ TRACKER ============================ */
  var KEY = "jscc.tracker.v1";
  var STATUSES = ["To find", "Contacted", "Replied", "Interview", "Offer", "Rejected"];
  var STATUS_CLASS = { "To find": "s-tofind", "Contacted": "s-contacted", "Replied": "s-replied", "Interview": "s-interview", "Offer": "s-offer", "Rejected": "s-rejected" };

  function loadRecords() { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) { return []; } }
  function saveRecords(r) { localStorage.setItem(KEY, JSON.stringify(r)); }

  function renderTracker() {
    var records = loadRecords();
    var counts = {}; STATUSES.forEach(function (s) { counts[s] = 0; });
    records.forEach(function (r) { if (counts[r.status] != null) counts[r.status]++; });

    content.innerHTML =
      '<div class="section-head">' +
        '<div class="stats" style="flex:1">' +
          stat(records.length, "Total") +
          stat(counts["Contacted"], "Contacted") +
          stat(counts["Interview"], "Interviews") +
          stat(counts["Offer"], "Offers") +
        "</div>" +
      "</div>" +
      '<div class="section-head"><p class="lede" style="margin:0">A focused, personalized list beats a giant blast. Add the real contacts you find, log the source, and follow up on time.</p>' +
        '<div class="actions">' +
          '<button class="btn primary" id="addBtn">+ Add contact</button>' +
          '<button class="btn" id="exportBtn">Export CSV</button>' +
          '<label class="btn" for="importInput">Import CSV</label>' +
          '<input id="importInput" type="file" accept=".csv,text/csv" style="display:none" />' +
        "</div>" +
      "</div>" +
      (records.length ? tableHTML(records) :
        '<div class="empty"><div class="big">📭</div><strong>No contacts yet.</strong>' +
        '<p>Head to <b>Top 50 Roles</b> or <b>Employers</b> and hit “+ Track”, or add one manually.</p></div>');

    $("#addBtn").addEventListener("click", function () { openTrackerModal({}); });
    $("#exportBtn").addEventListener("click", exportCSV);
    $("#importInput").addEventListener("change", importCSV);

    var tbody = $("#trackBody");
    if (tbody) tbody.addEventListener("click", function (e) {
      var ed = e.target.closest("[data-edit]"); var del = e.target.closest("[data-del]");
      if (ed) openTrackerModal(records[+ed.dataset.edit], +ed.dataset.edit);
      if (del) {
        if (confirm("Delete this contact?")) { records.splice(+del.dataset.del, 1); saveRecords(records); renderTracker(); }
      }
    });

    function stat(n, lbl) { return '<div class="stat"><div class="num">' + (n || 0) + '</div><div class="lbl">' + lbl + "</div></div>"; }
  }

  function tableHTML(records) {
    return '<div class="table-wrap"><table><thead><tr>' +
      "<th>Company</th><th>Role</th><th>Contact</th><th>Status</th><th>Date</th><th>Source</th><th>Notes</th><th></th>" +
      '</tr></thead><tbody id="trackBody">' +
      records.map(function (r, i) {
        return "<tr>" +
          "<td><b>" + esc(r.company) + "</b></td>" +
          "<td>" + esc(r.role) + "</td>" +
          "<td>" + esc(r.contactName) + (r.contactRole ? '<br><span style="color:var(--text-soft);font-size:12px">' + esc(r.contactRole) + "</span>" : "") + "</td>" +
          '<td><span class="status-pill ' + (STATUS_CLASS[r.status] || "s-tofind") + '">' + esc(r.status || "To find") + "</span></td>" +
          "<td>" + esc(r.date || "") + "</td>" +
          "<td>" + (r.source ? '<a href="' + esc(r.source) + '" target="_blank" rel="noopener">link ↗</a>' : "") + "</td>" +
          '<td style="max-width:220px;color:var(--text-soft)">' + esc(r.notes || "") + "</td>" +
          '<td style="white-space:nowrap"><button class="btn ghost sm" data-edit="' + i + '">Edit</button> ' +
          '<button class="btn ghost sm danger" data-del="' + i + '">✕</button></td>' +
        "</tr>";
      }).join("") +
      "</tbody></table></div>";
  }

  function openTrackerModal(rec, idx) {
    rec = rec || {};
    var editing = idx != null;
    var back = el('<div class="modal-back open"></div>');
    back.innerHTML =
      '<div class="modal"><div class="modal-head"><h3>' + (editing ? "Edit contact" : "Add contact") +
        '</h3><button class="icon-btn" id="mClose">✕</button></div>' +
      '<div class="modal-body">' +
        field("Company", "company", rec.company) +
        field("Role / Job title", "role", rec.role) +
        '<div class="row2">' +
          field("Contact name", "contactName", rec.contactName) +
          field("Contact title", "contactRole", rec.contactRole) +
        "</div>" +
        '<div class="row2">' +
          select("Status", "status", STATUSES, rec.status || "To find") +
          field("Date", "date", rec.date || new Date().toISOString().slice(0, 10), "date") +
        "</div>" +
        field("Source link (job post / LinkedIn)", "source", rec.source, "url") +
        textarea("Notes", "notes", rec.notes) +
      "</div>" +
      '<div class="modal-foot"><button class="btn" id="mCancel">Cancel</button>' +
        '<button class="btn primary" id="mSave">' + (editing ? "Save changes" : "Add contact") + "</button></div></div>";
    document.body.appendChild(back);

    function close() { back.remove(); }
    $("#mClose", back).addEventListener("click", close);
    $("#mCancel", back).addEventListener("click", close);
    back.addEventListener("click", function (e) { if (e.target === back) close(); });

    $("#mSave", back).addEventListener("click", function () {
      var get = function (n) { var f = back.querySelector('[name="' + n + '"]'); return f ? f.value.trim() : ""; };
      var newRec = { company: get("company"), role: get("role"), contactName: get("contactName"),
        contactRole: get("contactRole"), status: get("status"), date: get("date"),
        source: get("source"), notes: get("notes") };
      if (!newRec.company && !newRec.role && !newRec.contactName) { toast("Add at least a company, role, or name"); return; }
      var records = loadRecords();
      if (editing) records[idx] = newRec; else records.unshift(newRec);
      saveRecords(records); close(); renderTracker(); toast(editing ? "Updated" : "Added");
    });

    function field(label, name, val, type) { return '<div class="field">' + fieldInner(label, name, val, type) + "</div>"; }
    function fieldInner(label, name, val, type) {
      return "<label>" + esc(label) + '</label><input type="' + (type || "text") + '" name="' + name + '" value="' + esc(val || "") + '" />';
    }
    function select(label, name, opts, val) { return '<div class="field">' + selectInner(label, name, opts, val) + "</div>"; }
    function selectInner(label, name, opts, val) {
      return "<label>" + esc(label) + '</label><select name="' + name + '">' + opts.map(function (o) {
        return '<option' + (o === val ? " selected" : "") + ">" + esc(o) + "</option>"; }).join("") + "</select>";
    }
    function textarea(label, name, val) {
      return '<div class="field"><label>' + esc(label) + '</label><textarea name="' + name + '">' + esc(val || "") + "</textarea></div>";
    }
  }

  /* ---------- CSV ---------- */
  var CSV_COLS = ["company", "role", "contactName", "contactRole", "status", "date", "source", "notes"];
  function csvCell(v) { v = String(v == null ? "" : v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
  function exportCSV() {
    var records = loadRecords();
    if (!records.length) { toast("Nothing to export yet"); return; }
    var rows = [CSV_COLS.join(",")].concat(records.map(function (r) {
      return CSV_COLS.map(function (c) { return csvCell(r[c]); }).join(","); }));
    var blob = new Blob([rows.join("\n")], { type: "text/csv" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "job-outreach-" + new Date().toISOString().slice(0, 10) + ".csv";
    a.click(); URL.revokeObjectURL(a.href);
    toast("Exported " + records.length + " contacts");
  }
  function parseCSV(text) {
    var rows = [], row = [], cur = "", q = false;
    for (var i = 0; i < text.length; i++) {
      var ch = text[i];
      if (q) {
        if (ch === '"' && text[i + 1] === '"') { cur += '"'; i++; }
        else if (ch === '"') q = false; else cur += ch;
      } else if (ch === '"') q = true;
      else if (ch === ",") { row.push(cur); cur = ""; }
      else if (ch === "\n" || ch === "\r") {
        if (ch === "\r" && text[i + 1] === "\n") i++;
        row.push(cur); rows.push(row); row = []; cur = "";
      } else cur += ch;
    }
    if (cur !== "" || row.length) { row.push(cur); rows.push(row); }
    return rows.filter(function (r) { return r.some(function (c) { return c !== ""; }); });
  }
  function importCSV(e) {
    var file = e.target.files[0]; if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      var rows = parseCSV(reader.result); if (!rows.length) { toast("Empty CSV"); return; }
      var header = rows[0].map(function (h) { return h.trim(); });
      var hasHeader = CSV_COLS.some(function (c) { return header.indexOf(c) >= 0; });
      var dataRows = hasHeader ? rows.slice(1) : rows;
      var cols = hasHeader ? header : CSV_COLS;
      var imported = dataRows.map(function (r) {
        var o = {}; cols.forEach(function (c, i) { if (CSV_COLS.indexOf(c) >= 0) o[c] = (r[i] || "").trim(); }); return o;
      });
      var records = loadRecords().concat(imported);
      saveRecords(records); renderTracker(); toast("Imported " + imported.length + " contacts");
    };
    reader.readAsText(file); e.target.value = "";
  }

  /* ============================ SHELL ============================ */
  function uniq(a) { return a.filter(function (v, i) { return a.indexOf(v) === i; }); }

  var RENDER = { roles: renderRoles, employers: renderEmployers, resources: renderResources,
    playbook: renderPlaybook, templates: renderTemplates, tracker: renderTracker };

  function show(view) {
    var meta = VIEWS[view] || VIEWS.roles;
    $("#viewTitle").textContent = meta.title;
    $("#viewSub").textContent = meta.sub;
    [].forEach.call(document.querySelectorAll(".nav-item"), function (b) {
      b.classList.toggle("active", b.dataset.view === view);
    });
    (RENDER[view] || renderRoles)();
    if (window.innerWidth <= 880) $("#sidebar").classList.remove("open");
    if (history.replaceState) history.replaceState(null, "", "#" + view);
  }

  function init() {
    // header meta
    $("#updatedBadge").textContent = "Updated " + (D.meta && D.meta.updated || "");
    $("#footerNote").textContent = (D.meta && D.meta.note) || "";

    // theme
    var saved = localStorage.getItem("jscc.theme");
    var theme = saved || (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
    applyTheme(theme);
    $("#themeBtn").addEventListener("click", function () {
      applyTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
    });
    function applyTheme(t) {
      document.documentElement.setAttribute("data-theme", t);
      localStorage.setItem("jscc.theme", t);
      $("#themeBtn").textContent = t === "dark" ? "☀️" : "🌙";
    }

    // nav
    $("#nav").addEventListener("click", function (e) {
      var b = e.target.closest(".nav-item"); if (b) show(b.dataset.view);
    });
    $("#menuBtn").addEventListener("click", function () { $("#sidebar").classList.toggle("open"); });

    var start = (location.hash || "").replace("#", "");
    show(VIEWS[start] ? start : "roles");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
