/**
 * Homepage Renderer & Interactions — Xiang Li (李享)
 */
(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  const ICONS = {
    email:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    scholar:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3Zm-6.82 9.48L12 16.2l6.82-3.72A5.5 5.5 0 0 1 19 14c0 3.04-3.13 5.5-7 5.5S5 17.04 5 14c0-.53.06-1.03.18-1.52Z"/></svg>',
    github:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.86.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.36 9.36 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"/></svg>'
  };

  let activeFilter = "all";
  let toastTimer = null;

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2000);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function isSelfAuthor(authorName) {
    const clean = authorName.replace(/[#*†\s]/g, "").toLowerCase();
    return clean === "xiangli" || clean === "李享";
  }

  function formatAuthorName(authorName, role) {
    const match = authorName.match(/^([^#*†]+?)([#*†]+)?$/);
    const base = match ? match[1].trim() : authorName;
    const marks = match && match[2] ? match[2] : "";
    const sup = marks ? "<sup>" + escapeHtml(marks) + "</sup>" : "";

    if (isSelfAuthor(authorName)) {
      const cls =
        role === "first"
          ? "author-self-first"
          : role === "cofirst"
            ? "author-self-cofirst"
            : "author-self-coauthor";
      return '<span class="' + cls + '">' + escapeHtml(base) + sup + "</span>";
    }
    return escapeHtml(base) + sup;
  }

  function renderSidebar() {
    const p = data.profile;
    const sidebar = document.getElementById("profile-sidebar");
    if (!sidebar) return;

    const links = [];
    if (p.email) {
      links.push(
        '<a class="icon-link" href="mailto:' +
          escapeHtml(p.email) +
          '" title="Email: ' +
          escapeHtml(p.email) +
          '" aria-label="Email">' +
          ICONS.email +
          "</a>"
      );
    }
    if (p.googleScholar) {
      links.push(
        '<a class="icon-link" href="' +
          escapeHtml(p.googleScholar) +
          '" target="_blank" rel="noopener" title="Google Scholar" aria-label="Google Scholar">' +
          ICONS.scholar +
          "</a>"
      );
    }
    if (p.github) {
      links.push(
        '<a class="icon-link" href="' +
          escapeHtml(p.github) +
          '" target="_blank" rel="noopener" title="GitHub" aria-label="GitHub">' +
          ICONS.github +
          "</a>"
      );
    }

    sidebar.innerHTML =
      '<div class="avatar-ring">' +
      '<img class="avatar-img" src="' +
      escapeHtml(p.avatar) +
      '" alt="' +
      escapeHtml(p.nameEn) +
      '" />' +
      "</div>" +
      '<h2 class="profile-name-en">' +
      escapeHtml(p.nameEn) +
      "</h2>" +
      (p.nameZh ? '<p class="profile-name-zh">' + escapeHtml(p.nameZh) + "</p>" : "") +
      '<p class="profile-affiliation">' +
      escapeHtml(p.affiliation) +
      "</p>" +
      '<div class="profile-icons">' +
      links.join("") +
      "</div>" +
      (p.location
        ? '<a class="profile-location" href="' +
          escapeHtml(p.locationUrl || "#") +
          '" target="_blank" rel="noopener">' +
          escapeHtml(p.location) +
          "</a>"
        : "");
  }

  function renderAbout() {
    const body = document.getElementById("about-body");
    const themes = document.getElementById("research-themes");

    if (body) {
      body.innerHTML = data.about.paragraphs
        .map(function (html) {
          return "<p>" + html + "</p>";
        })
        .join("");
    }

    if (themes && data.about.researchThemes && data.about.researchThemes.length) {
      themes.innerHTML =
        '<p class="research-themes-title">Research Themes</p>' +
        '<div class="research-themes-list">' +
        data.about.researchThemes
          .map(function (t) {
            return '<span class="research-theme-item">' + escapeHtml(t) + "</span>";
          })
          .join("") +
        "</div>";
    }
  }

  function renderNews() {
    const list = document.getElementById("news-list");
    if (!list) return;

    list.innerHTML = data.news
      .map(function (item) {
        return (
          '<li class="news-item">' +
          '<span class="news-date">' +
          escapeHtml(item.date) +
          "</span>" +
          '<span class="news-text">' +
          item.html +
          "</span>" +
          "</li>"
        );
      })
      .join("");
  }

  function renderPublicationStats() {
    const container = document.getElementById("pub-stats");
    if (!container) return;

    const firstCount = data.publications.filter(function (p) {
      return p.role === "first";
    }).length;
    const totalCount = data.publications.length;
    const fallbackCit = data.profile.scholarStats.fallbackCitations;

    container.innerHTML =
      '<button type="button" class="stat-pill stat-first' +
      (activeFilter === "first" ? " is-selected" : "") +
      '" data-pill-filter="first">' +
      "<strong>" +
      firstCount +
      "</strong> First-author papers" +
      "</button>" +
      '<button type="button" class="stat-pill stat-cofirst" data-pill-filter="all">' +
      "<strong>" +
      totalCount +
      "</strong> Selected publications" +
      "</button>" +
      '<a class="stat-pill stat-citations" href="' +
      escapeHtml(data.profile.googleScholar) +
      '" target="_blank" rel="noopener">' +
      '<strong id="total_cit">' +
      fallbackCit +
      "</strong> Google Scholar citations" +
      "</a>";

    container.querySelectorAll("[data-pill-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const target = btn.getAttribute("data-pill-filter");
        setFilter(target === "all" ? "all" : activeFilter === target ? "all" : target);
      });
    });
  }

  function renderPublicationFilters() {
    const container = document.getElementById("pub-filters");
    if (!container) return;

    const pubs = data.publications;
    const counts = {
      all: pubs.length,
      first: pubs.filter(function (p) {
        return p.role === "first";
      }).length,
      conference: pubs.filter(function (p) {
        return p.category === "conference";
      }).length,
      journal: pubs.filter(function (p) {
        return p.category === "journal";
      }).length
    };

    const tabs = [
      { id: "all", label: "All (" + counts.all + ")" },
      { id: "first", label: "First-author (" + counts.first + ")" },
      { id: "conference", label: "Conferences (" + counts.conference + ")" },
      { id: "journal", label: "Journals (" + counts.journal + ")" }
    ];

    container.innerHTML = tabs
      .map(function (t) {
        const active = activeFilter === t.id;
        return (
          '<button type="button" role="tab" aria-selected="' +
          active +
          '" class="filter-tab' +
          (active ? " is-active" : "") +
          '" data-filter="' +
          t.id +
          '">' +
          escapeHtml(t.label) +
          "</button>"
        );
      })
      .join("");

    container.querySelectorAll("[data-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setFilter(btn.getAttribute("data-filter"));
      });
    });
  }

  function getFilteredPublications() {
    return data.publications.filter(function (p) {
      if (activeFilter === "first") return p.role === "first";
      if (activeFilter === "cofirst") return p.role === "cofirst";
      if (activeFilter === "lead") return p.role === "first" || p.role === "cofirst";
      if (activeFilter === "conference") return p.category === "conference";
      if (activeFilter === "journal") return p.category === "journal";
      return true;
    });
  }

  function renderPublications() {
    const container = document.getElementById("pub-groups");
    if (!container) return;

    const filtered = getFilteredPublications();
    const groupsMap = new Map();

    filtered.forEach(function (pub) {
      if (!groupsMap.has(pub.year)) {
        groupsMap.set(pub.year, []);
      }
      groupsMap.get(pub.year).push(pub);
    });

    const years = Array.from(groupsMap.keys()).sort(function (a, b) {
      return b - a;
    });

    container.innerHTML = years
      .map(function (year) {
        const itemsHtml = groupsMap
          .get(year)
          .map(function (pub) {
            const titleHtml = pub.url
              ? '<a href="' +
                escapeHtml(pub.url) +
                '" target="_blank" rel="noopener">' +
                escapeHtml(pub.title) +
                "</a>"
              : escapeHtml(pub.title);

            const authorsHtml = pub.authors
              .map(function (a) {
                return formatAuthorName(a, pub.role);
              })
              .join(", ");

            const badgeHtml = pub.distinction
              ? '<span class="venue-badge badge-' +
                escapeHtml(pub.distinction.type || "spotlight") +
                '">' +
                escapeHtml(pub.distinction.label) +
                "</span>"
              : "";

            const actions = [];
            if (pub.url) {
              actions.push(
                '<a class="pub-action-btn" href="' +
                  escapeHtml(pub.url) +
                  '" target="_blank" rel="noopener">Paper</a>'
              );
            }
            if (pub.codeUrl) {
              actions.push(
                '<a class="pub-action-btn" href="' +
                  escapeHtml(pub.codeUrl) +
                  '" target="_blank" rel="noopener">Code</a>'
              );
            }
            if (pub.bibtex) {
              actions.push(
                '<button type="button" class="pub-action-btn" data-toggle-bib="' +
                  escapeHtml(pub.id) +
                  '">BibTeX</button>'
              );
            }

            const bibHtml = pub.bibtex
              ? '<div class="bibtex-box" id="bib-' +
                escapeHtml(pub.id) +
                '">' +
                '<div class="bibtex-header">' +
                '<span class="bibtex-label">BibTeX</span>' +
                '<button type="button" class="bibtex-copy-btn" data-copy-bib="' +
                escapeHtml(pub.id) +
                '">Copy</button>' +
                "</div>" +
                '<pre class="bibtex-code">' +
                escapeHtml(pub.bibtex) +
                "</pre>" +
                "</div>"
              : "";

            const logoClass =
              "venue-logo" + (pub.venueStyle ? " venue-logo--" + escapeHtml(pub.venueStyle) : "");

            return (
              '<article class="pub-item">' +
              '<div class="pub-venue-col">' +
              '<div class="venue-visual">' +
              '<img class="' +
              logoClass +
              '" src="' +
              escapeHtml(pub.venueLogo) +
              '" alt="' +
              escapeHtml(pub.venue) +
              '" loading="lazy" />' +
              "</div>" +
              '<span class="venue-caption">' +
              escapeHtml(pub.venue) +
              "</span>" +
              badgeHtml +
              "</div>" +
              '<div class="pub-details">' +
              '<h3 class="pub-title">' +
              titleHtml +
              "</h3>" +
              '<p class="pub-authors">' +
              authorsHtml +
              "</p>" +
              (actions.length ? '<div class="pub-actions">' + actions.join("") + "</div>" : "") +
              bibHtml +
              "</div>" +
              "</article>"
            );
          })
          .join("");

        return (
          '<div class="pub-year-group">' +
          '<h2 class="pub-year-heading">' +
          year +
          "</h2>" +
          itemsHtml +
          "</div>"
        );
      })
      .join("");

    // Bind BibTeX toggle & copy buttons
    container.querySelectorAll("[data-toggle-bib]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-toggle-bib");
        const box = document.getElementById("bib-" + id);
        if (box) {
          const isOpen = box.classList.toggle("is-open");
          btn.classList.toggle("is-active", isOpen);
        }
      });
    });

    container.querySelectorAll("[data-copy-bib]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = btn.getAttribute("data-copy-bib");
        const pub = data.publications.find(function (p) {
          return p.id === id;
        });
        if (!pub || !pub.bibtex) return;

        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(pub.bibtex).then(
            function () {
              const original = btn.textContent;
              btn.textContent = "Copied!";
              setTimeout(function () {
                btn.textContent = original;
              }, 1600);
              showToast("BibTeX copied to clipboard");
            },
            function () {
              showToast("Press Ctrl+C to copy BibTeX");
            }
          );
        } else {
          showToast("Press Ctrl+C to copy BibTeX");
        }
      });
    });
  }

  function setFilter(nextFilter) {
    activeFilter = nextFilter;
    // Update pill highlight without losing live citation count
    const citEl = document.getElementById("total_cit");
    const currentCit = citEl ? citEl.textContent : data.profile.scholarStats.fallbackCitations;
    renderPublicationStats();
    const nextCitEl = document.getElementById("total_cit");
    if (nextCitEl && currentCit) nextCitEl.textContent = currentCit;

    renderPublicationFilters();
    renderPublications();
  }

  function renderEducation() {
    const list = document.getElementById("education-list");
    if (!list) return;

    list.innerHTML = data.education
      .map(function (item) {
        return (
          '<li class="education-item">' +
          '<span class="edu-period">' +
          escapeHtml(item.period) +
          "</span>" +
          '<div class="edu-main">' +
          '<div class="edu-school">' +
          escapeHtml(item.institution) +
          "</div>" +
          (item.detail ? '<div class="edu-detail">' + escapeHtml(item.detail) + "</div>" : "") +
          "</div>" +
          "</li>"
        );
      })
      .join("");
  }

  function renderHonors() {
    const body = document.getElementById("honors-body");
    if (!body || !data.honors || !data.honors.items.length) return;

    body.innerHTML =
      '<h2 class="subsection-label">' +
      escapeHtml(data.honors.subheading || "Selected Honors") +
      "</h2>" +
      '<ul class="honors-list">' +
      data.honors.items
        .map(function (item) {
          return "<li>" + escapeHtml(item) + "</li>";
        })
        .join("") +
      "</ul>";
  }

  function renderService() {
    const body = document.getElementById("service-body");
    if (!body || !data.service || !data.service.groups.length) return;

    body.innerHTML = data.service.groups
      .map(function (group) {
        const line = group.entries
          .map(function (e) {
            const v = '<span class="service-venue">' + escapeHtml(e.venue) + "</span>";
            return e.detail ? v + ", " + escapeHtml(e.detail) : v;
          })
          .join("; ");
        return (
          '<h2 class="subsection-label">' +
          escapeHtml(group.title) +
          "</h2>" +
          '<p class="service-line">' +
          line +
          ".</p>"
        );
      })
      .join("");
  }

  function renderVisitors() {
    const body = document.getElementById("visitors-body");
    if (!body || !data.visitors) return;

    if (data.visitors.mapMyVisitorsScript) {
      const script = document.createElement("script");
      script.type = "text/javascript";
      script.id = "mmvst_globe";
      script.src = data.visitors.mapMyVisitorsScript;
      body.appendChild(script);
      return;
    }

    if (typeof window.initVisitorGlobe === "function") {
      window.initVisitorGlobe(body, data.visitors.locations || []);
    }
  }

  function renderFooter() {
    const el = document.getElementById("footer-text");
    if (!el) return;
    const year = new Date().getFullYear();
    el.textContent = "© " + year + " " + data.profile.nameEn + " · " + data.profile.affiliation;
  }

  async function syncGoogleScholarStats() {
    const stats = data.profile.scholarStats;
    if (!stats || !stats.urls || !stats.urls.length) return;

    for (let i = 0; i < stats.urls.length; i++) {
      try {
        const res = await fetch(stats.urls[i], { cache: "no-cache" });
        if (!res.ok) continue;
        const json = await res.json();
        if (json && typeof json.citedby === "number") {
          const citEl = document.getElementById("total_cit");
          if (citEl) citEl.textContent = String(json.citedby);
          return;
        }
      } catch (_err) {
        // Fallback to next mirror or cached fallbackCitations
      }
    }
  }

  function initScrollSpy() {
    const navLinks = Array.from(document.querySelectorAll(".nav-link[data-section]"));
    const sections = navLinks
      .map(function (link) {
        return document.getElementById(link.getAttribute("data-section"));
      })
      .filter(Boolean);

    if (!sections.length) return;

    function updateActive() {
      const scrollY = window.scrollY + 120;
      let currentId = sections[0].id;

      for (let i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= scrollY) {
          currentId = sections[i].id;
        }
      }

      // Highlight final section when scrolled to page bottom
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        currentId = sections[sections.length - 1].id;
      }

      navLinks.forEach(function (link) {
        link.classList.toggle("is-active", link.getAttribute("data-section") === currentId);
      });
    }

    window.addEventListener("scroll", updateActive, { passive: true });
    updateActive();
  }

  // Boot
  renderSidebar();
  renderAbout();
  renderNews();
  renderPublicationStats();
  renderPublicationFilters();
  renderPublications();
  renderEducation();
  renderHonors();
  renderService();
  renderVisitors();
  renderFooter();
  initScrollSpy();
  syncGoogleScholarStats();
})();
