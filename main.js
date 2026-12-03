/* Builds the pages from projects.js. You shouldn't need to edit this file. */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var ALL = window.PROJECTS || [];
  var PROJECTS = ALL.filter(function (p) { return p.published; });
  var SVG_NS = "http://www.w3.org/2000/svg";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- helpers ---------- */
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "text") node.textContent = attrs[k];
      else if (k === "html") node.innerHTML = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }
  function svgEl(tag, attrs) {
    var node = document.createElementNS(SVG_NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    return node;
  }
  function hash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function rng(seed) {
    return function () {
      seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function githubUrl(repo) {
    return "https://github.com/" + SITE.githubUser + (repo ? "/" + repo : "");
  }
  function projectUrl(p) { return "project.html?id=" + encodeURIComponent(p.id); }

  /* ---------- contour map generator ----------
     Each "hill" is a set of nested, wobbly closed loops, like elevation
     lines on a topographic map. Every 5th line is drawn heavier (an index contour). */
  function smoothClosed(pts) {
    var n = pts.length, d = "M" + pts[0][0].toFixed(1) + " " + pts[0][1].toFixed(1);
    for (var i = 0; i < n; i++) {
      var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      d += "C" + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1) + " " + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1) +
        " " + (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1) + " " + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1) +
        " " + p2[0].toFixed(1) + " " + p2[1].toFixed(1);
    }
    return d + "Z";
  }
  function contours(w, h, seed, opts) {
    var r = rng(seed), out = [];
    var hills = opts.hills, levels = opts.levels, spacing = opts.spacing;
    for (var k = 0; k < hills; k++) {
      var cx = w * (opts.xMin + r() * (opts.xMax - opts.xMin));
      var cy = h * (0.1 + r() * 0.8);
      var waves = [];
      for (var j = 0; j < 4; j++) waves.push({ f: 2 + j + Math.floor(r() * 2), a: 0.05 + r() * 0.09, p: r() * Math.PI * 2 });
      var stretch = 0.7 + r() * 0.6, tilt = r() * Math.PI;
      for (var L = 1; L <= levels; L++) {
        var base = spacing * L * (0.85 + r() * 0.1), pts = [];
        for (var s = 0; s < 48; s++) {
          var th = (s / 48) * Math.PI * 2, wob = 1;
          waves.forEach(function (wv) { wob += wv.a * Math.sin(wv.f * th + wv.p + L * 0.08); });
          var x = Math.cos(th) * base * wob * stretch, y = Math.sin(th) * base * wob;
          pts.push([cx + x * Math.cos(tilt) - y * Math.sin(tilt), cy + x * Math.sin(tilt) + y * Math.cos(tilt)]);
        }
        out.push({ d: smoothClosed(pts), index: L % 5 === 0, level: L, levels: levels });
      }
    }
    return out;
  }
  function drawContours(svg, w, h, seed, opts) {
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    contours(w, h, seed, opts).forEach(function (c) {
      var path = svgEl("path", { d: c.d });
      if (c.index) path.setAttribute("class", "index");
      path.style.opacity = (opts.fade ? 0.85 - (c.level / c.levels) * 0.6 : 0.75).toFixed(2);
      svg.appendChild(path);
    });
    return svg;
  }
  function thumbSvg(p, w, h, opts) {
    var svg = svgEl("svg", { "aria-hidden": "true", focusable: "false", class: "contour" });
    svg.style.background = "var(--ink)";
    return drawContours(svg, w, h, hash(p.id), Object.assign({ hills: 2, levels: 9, spacing: 9, xMin: 0.1, xMax: 0.9, fade: true }, opts || {}));
  }

  /* ---------- shared header + footer ---------- */
  function buildNav(onHome) {
    var nav = document.getElementById("nav");
    if (!nav) return;
    var prefix = onHome ? "" : "./";
    var items = [
      { href: prefix + "#projects", text: "Projects" },
      { href: prefix + "#about", text: "About" },
    ];
    if (SITE.resume) items.push({ href: SITE.resume, text: "Resume" });
    if (SITE.linkedin) items.push({ href: SITE.linkedin, text: "LinkedIn", ext: true });
    if (SITE.githubUser) items.push({ href: githubUrl(), text: "GitHub", ext: true });
    items.forEach(function (it) {
      var a = el("a", { href: it.href, text: it.text });
      if (it.ext) { a.target = "_blank"; a.rel = "noopener"; }
      nav.appendChild(a);
    });
    var brand = document.getElementById("brand");
    if (brand && SITE.name) brand.textContent = SITE.name;
    var foot = document.getElementById("footer-text");
    if (foot) foot.textContent = "© " + new Date().getFullYear() + " " + (SITE.name || "") + ". Built with GitHub Pages.";
  }

  function linksFor(p) {
    var wrap = el("div", { class: "links" });
    if (p.live) wrap.appendChild(el("a", { href: p.live, target: "_blank", rel: "noopener", text: "Open the live map" }));
    if (p.repo) wrap.appendChild(el("a", { href: githubUrl(p.repo), target: "_blank", rel: "noopener", text: "View code on GitHub" }));
    return wrap;
  }
  function toolList(p) {
    if (!p.tools || !p.tools.length) return null;
    return el("ul", { class: "tools", "aria-label": "Tools used" }, p.tools.map(function (t) { return el("li", { text: t }); }));
  }
  function metaText(p) { return [p.category, p.year].filter(Boolean).join(", "); }

  /* ---------- home page ---------- */
  function buildHome() {
    var name = SITE.name || "";
    var h1 = document.getElementById("hero-name");
    var parts = name.split(" ");
    h1.innerHTML = "";
    parts.forEach(function (part, i) { h1.appendChild(document.createTextNode(part)); if (i < parts.length - 1) h1.appendChild(el("br")); });
    document.getElementById("tagline").textContent = SITE.tagline || "";
    document.getElementById("about-text").textContent = SITE.about || "";

    // Hero contour map
    var hero = document.getElementById("hero-map");
    drawContours(hero, 1400, 760, hash(name || "portfolio"), { hills: 4, levels: 16, spacing: 26, xMin: 0.25, xMax: 1, fade: true });
    if (!reduceMotion) {
      Array.prototype.forEach.call(hero.querySelectorAll("path"), function (path, i) {
        var len = path.getTotalLength();
        path.style.strokeDasharray = len;
        path.style.strokeDashoffset = len;
        path.style.animationDelay = (i % 16) * 0.06 + "s";
      });
      requestAnimationFrame(function () { hero.classList.add("drawing"); });
    }

    // One pin on the map per published project
    var pins = document.getElementById("pins");
    var r = rng(hash(name + "pins")), placed = [];
    PROJECTS.forEach(function (p) {
      var x, y, tries = 0;
      do {
        x = 40 + r() * 53; y = 10 + r() * 80; tries++;
      } while (tries < 40 && placed.some(function (q) { return Math.hypot(q[0] - x, (q[1] - y) * 0.6) < 16; }));
      placed.push([x, y]);
      var a = el("a", { class: "pin", href: projectUrl(p), "aria-label": p.title });
      a.style.left = x + "%"; a.style.top = y + "%";
      a.innerHTML = '<span class="pin-label"></span><svg viewBox="0 0 22 30" aria-hidden="true"><path d="M11 29C11 29 21 17.5 21 11A10 10 0 0 0 1 11C1 17.5 11 29 11 29Z" fill="#f2b53a" stroke="#12313a" stroke-width="1.5"/><circle cx="11" cy="11" r="3.6" fill="#12313a"/></svg>';
      a.querySelector(".pin-label").textContent = p.title;
      pins.appendChild(a);
    });

    // Project list
    var list = document.getElementById("project-list");
    PROJECTS.forEach(function (p) {
      var thumb = el("a", { class: "thumb", href: projectUrl(p), tabindex: "-1", "aria-hidden": "true" });
      var cover = p.visuals && p.visuals.images && p.visuals.images[0];
      if (cover) thumb.appendChild(el("img", { src: cover.src, alt: "" }));
      else thumb.appendChild(thumbSvg(p, 120, 120));
      var body = el("div", {}, [
        el("h3", {}, [el("a", { href: projectUrl(p), text: p.title })]),
        metaText(p) ? el("p", { class: "meta", text: metaText(p) }) : null,
        el("p", { text: p.summary || "" }),
        toolList(p),
        linksFor(p),
      ]);
      list.appendChild(el("li", { class: "project" }, [thumb, body]));
    });

    // Contact buttons
    var contact = document.getElementById("contact");
    function add(href, text, ext) {
      var a = el("a", { href: href, text: text });
      if (ext) { a.target = "_blank"; a.rel = "noopener"; }
      contact.appendChild(el("li", {}, [a]));
    }
    if (SITE.resume) add(SITE.resume, "Download my resume", true);
    if (SITE.linkedin) add(SITE.linkedin, "Connect on LinkedIn", true);
    if (SITE.email) add("mailto:" + SITE.email, "Email me");
    if (SITE.githubUser) add(githubUrl(), "See my GitHub", true);
  }

  /* ---------- project detail page ---------- */
  function buildDetail() {
    var root = document.getElementById("detail");
    var id = new URLSearchParams(location.search).get("id");
    var p = PROJECTS.filter(function (x) { return x.id === id; })[0];
    var back = el("a", { class: "back", href: "./#projects", text: "Back to all projects" });

    if (!p) {
      root.appendChild(el("div", { class: "missing" }, [
        el("h1", { text: "This project isn't available yet" }),
        el("p", { class: "lede", text: "It may still be in progress. Browse the finished projects instead." }),
        el("p", {}, [back]),
      ]));
      return;
    }
    document.title = p.title + " | " + (SITE.name || "");

    var mapBand = el("div", { class: "detail-map" });
    mapBand.appendChild(thumbSvg(p, 900, 220, { hills: 3, levels: 12, spacing: 16 }));

    root.appendChild(back);
    root.appendChild(mapBand);
    root.appendChild(el("h1", { text: p.title }));
    if (metaText(p)) root.appendChild(el("p", { class: "meta", text: metaText(p) }));
    root.appendChild(el("p", { class: "lede", text: p.summary || "" }));
    var tl = toolList(p); if (tl) root.appendChild(tl);
    root.appendChild(linksFor(p));

    var data = p.data || {};
    if ((data.sources && data.sources.length) || (data.steps && data.steps.length)) {
      var ds = el("section", { "aria-labelledby": "data-h" }, [el("h2", { id: "data-h", text: "The data" })]);
      if (data.sources && data.sources.length) {
        ds.appendChild(el("h3", { text: "Sources" }));
        ds.appendChild(el("ul", {}, data.sources.map(function (s) { return el("li", { text: s }); })));
      }
      if (data.steps && data.steps.length) {
        ds.appendChild(el("h3", { text: "How I processed it" }));
        ds.appendChild(el("ol", { class: "steps" }, data.steps.map(function (s) { return el("li", { text: s }); })));
      }
      root.appendChild(ds);
    }

    var vis = p.visuals || {};
    if (vis.description || (vis.images && vis.images.length)) {
      var vs = el("section", { "aria-labelledby": "vis-h" }, [el("h2", { id: "vis-h", text: "Visual development" })]);
      if (vis.description) vs.appendChild(el("p", { text: vis.description }));
      if (vis.images && vis.images.length) {
        vs.appendChild(el("div", { class: "gallery" }, vis.images.map(function (img) {
          return el("figure", {}, [
            el("img", { src: img.src, alt: img.alt || "", loading: "lazy" }),
            img.caption ? el("figcaption", { text: img.caption }) : null,
          ]);
        })));
      }
      root.appendChild(vs);
    }
  }

  var onDetail = document.body.classList.contains("detail-page");
  buildNav(!onDetail);
  if (onDetail) buildDetail(); else buildHome();
})();
