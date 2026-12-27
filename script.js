(function () {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#site-nav");
  const form = document.querySelector("#inquiry-form");
  const formError = document.querySelector("#form-error");
  const copyButton = document.querySelector("#copy-email");
  const copyStatus = document.querySelector("#copy-status");
  const email = "perry.walton@waltoncorrosion.com";

  function closeNav() {
    if (!toggle || !nav) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeNav();
    });
  }

  if (copyButton && copyStatus) {
    copyButton.addEventListener("click", async function () {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
          copyStatus.textContent = "Email address copied.";
          return;
        }
        throw new Error("Clipboard API unavailable");
      } catch (error) {
        const field = document.createElement("textarea");
        field.value = email;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.top = "0";
        field.style.left = "0";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.focus();
        field.select();
        const copied = document.execCommand("copy");
        field.remove();
        copyStatus.textContent = copied
          ? "Email address copied."
          : "Copy failed. Use the address above.";
      }
    });
  }

  function fieldValue(id) {
    const field = document.getElementById(id);
    return field ? field.value.trim() : "";
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  if (form && formError) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      formError.hidden = true;
      formError.textContent = "";

      const name = fieldValue("name");
      const organization = fieldValue("organization");
      const fromEmail = fieldValue("email");
      const inquiry = fieldValue("inquiry");
      const asset = fieldValue("asset");
      const message = fieldValue("message");
      const honeypot = fieldValue("company-website");

      if (honeypot) {
        return;
      }

      if (!name || !fromEmail || !inquiry || !message) {
        formError.hidden = false;
        formError.textContent = "Please complete name, work email, inquiry type, and message.";
        return;
      }

      if (!isValidEmail(fromEmail)) {
        formError.hidden = false;
        formError.textContent = "Please enter a valid work email address.";
        return;
      }

      const subject = "Halyard™ inquiry: " + inquiry;
      const body = [
        "Name: " + name,
        "Organization: " + (organization || "Not provided"),
        "Email: " + fromEmail,
        "Inquiry type: " + inquiry,
        "Asset or application: " + (asset || "Not provided"),
        "",
        message,
      ].join("\n");

      window.location.href =
        "mailto:" +
        email +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);
    });
  }
})();
