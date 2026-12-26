(function () {
  const profile = window.CV_PROFILE;
  if (!profile) return;

  const ICONS = {
    github: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>',
    linkedin: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>',
    telegram: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"></path><path d="M22 2 11 13"></path></svg>',
    globe: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>',
    link: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>'
  };

  // Document title & header fields
  document.title = `${profile.name} — CV Card`;
  document.getElementById("profile-initials").textContent = profile.initials || profile.name.slice(0, 2).toUpperCase();
  document.getElementById("profile-name").textContent = profile.name;
  document.getElementById("profile-role").textContent = profile.role;

  const locationEl = document.getElementById("profile-location");
  if (profile.location) {
    locationEl.textContent = profile.location;
  } else {
    locationEl.style.display = "none";
  }

  const bioEl = document.getElementById("profile-bio");
  if (profile.bio) {
    bioEl.textContent = profile.bio;
  } else {
    bioEl.style.display = "none";
  }

  const availabilityEl = document.getElementById("profile-availability");
  if (profile.availability) {
    availabilityEl.textContent = profile.availability;
  } else {
    document.getElementById("status-pill").style.display = "none";
  }

  // Email CTA
  const emailBtn = document.getElementById("btn-email");
  if (profile.email) {
    emailBtn.href = `mailto:${profile.email}?subject=${encodeURIComponent("Hello " + profile.name)}`;
  } else {
    emailBtn.style.display = "none";
    document.querySelector(".actions").style.gridTemplateColumns = "1fr auto";
  }

  // Experience
  const expList = document.getElementById("experience-list");
  if (profile.experience && profile.experience.length) {
    profile.experience.forEach((item) => {
      const li = document.createElement("li");
      li.className = "timeline-item";
      li.innerHTML = `
        <div class="timeline-top">
          <span class="item-role"></span>
          <span class="item-period"></span>
        </div>
        <div class="item-company"></div>
        <p class="item-summary"></p>
      `;
      li.querySelector(".item-role").textContent = item.role;
      li.querySelector(".item-period").textContent = item.period;
      li.querySelector(".item-company").textContent = item.company;
      li.querySelector(".item-summary").textContent = item.summary;
      expList.appendChild(li);
    });
  } else {
    expList.closest(".section").style.display = "none";
  }

  // Skills
  const skillsList = document.getElementById("skills-list");
  if (profile.skills && profile.skills.length) {
    profile.skills.forEach((skill) => {
      const li = document.createElement("li");
      li.className = "skill-chip";
      li.textContent = skill;
      skillsList.appendChild(li);
    });
  } else {
    skillsList.closest(".section").style.display = "none";
  }

  // Education
  const eduList = document.getElementById("education-list");
  if (profile.education && profile.education.length) {
    profile.education.forEach((item) => {
      const li = document.createElement("li");
      li.innerHTML = `
        <div class="timeline-top">
          <span class="item-role"></span>
          <span class="item-period"></span>
        </div>
        <div class="item-company"></div>
      `;
      li.querySelector(".item-role").textContent = item.degree;
      li.querySelector(".item-period").textContent = item.period;
      li.querySelector(".item-company").textContent = item.school;
      eduList.appendChild(li);
    });
  } else {
    eduList.closest(".section").style.display = "none";
  }

  // Links
  const linksList = document.getElementById("links-list");
  if (profile.links && profile.links.length) {
    profile.links.forEach((link) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.className = "link-row";
      a.href = link.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.innerHTML = `
        <span class="link-left">
          ${ICONS[link.icon] || ICONS.link}
          <span class="link-label"></span>
        </span>
        <span class="link-handle"></span>
      `;
      a.querySelector(".link-label").textContent = link.label;
      a.querySelector(".link-handle").textContent = link.handle;
      li.appendChild(a);
      linksList.appendChild(li);
    });
  } else {
    linksList.closest(".section").style.display = "none";
  }

  // Theme handling
  const root = document.documentElement;
  const savedTheme = localStorage.getItem("cv-theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  root.setAttribute("data-theme", savedTheme || (prefersDark ? "dark" : "light"));

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("cv-theme", next);
  });

  // Toast helper
  let toastTimer;
  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("visible"), 2200);
  }

  // Save Contact (.vcf)
  document.getElementById("btn-vcard").addEventListener("click", () => {
    const vcard = [
      "BEGIN:VCARD",
      "VERSION:3.0",
      `FN:${profile.name}`,
      `TITLE:${profile.role}`,
      profile.email ? `EMAIL;TYPE=INTERNET:${profile.email}` : "",
      profile.phone ? `TEL;TYPE=CELL:${profile.phone}` : "",
      profile.website ? `URL:${profile.website}` : "",
      `NOTE:${profile.bio}`,
      "END:VCARD"
    ]
      .filter(Boolean)
      .join("\r\n");

    const blob = new Blob([vcard], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${profile.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.vcf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Contact card downloaded");
  });

  // Share / Copy link
  document.getElementById("btn-share").addEventListener("click", async () => {
    const shareData = {
      title: `${profile.name} — ${profile.role}`,
      text: `${profile.name} (${profile.role})`,
      url: window.location.href
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err && err.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("Link copied to clipboard");
    } catch {
      showToast("Copy the URL from your address bar");
    }
  });

  // Print / Save PDF
  document.getElementById("btn-print").addEventListener("click", () => {
    window.print();
  });
})();
