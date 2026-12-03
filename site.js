(() => {
  // Mobile menu: opens and closes the nav, and tells screen readers whether it is open
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    const setOpen = (open) => {
      nav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      toggle.textContent = open ? "✕" : "☰";
    };
    toggle.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  // Photo carousels: the arrow buttons scroll one photo at a time
  document.querySelectorAll("[data-carousel]").forEach((button) =>
    button.addEventListener("click", () => {
      const track = document.getElementById(button.dataset.carousel);
      const card = track?.querySelector("figure");
      if (!card) return;
      const gap = parseFloat(getComputedStyle(track).gap) || 17;
      track.scrollBy({
        left: Number(button.dataset.direction) * (card.getBoundingClientRect().width + gap),
        behavior: "smooth",
      });
    }),
  );

  // Contact form: sends through FormSubmit, which emails the farm. If that fails,
  // it falls back to opening the visitor's email app with the message filled in.
  const form = document.getElementById("contact-message");
  if (form) {
    const status = form.querySelector(".form-status");
    const button = form.querySelector('button[type="submit"]');
    const say = (text, ok) => {
      status.textContent = text;
      status.classList.toggle("is-error", !ok);
    };
    // Without JavaScript, FormSubmit sends the visitor back here with ?sent=1
    form.elements._next.value = location.origin + location.pathname + "?sent=1";
    if (new URLSearchParams(location.search).has("sent"))
      say("Thanks, your message is on its way. We'll reply by email.", true);
    const openEmailApp = (data) => {
      const body = ["Name: " + data.name, "Email: " + data.email, "", "Message:", data.message].join("\n");
      window.location.href =
        "mailto:fairfieldberries@gmail.com?subject=" +
        encodeURIComponent("Fairfield Berries website enquiry") +
        "&body=" +
        encodeURIComponent(body);
    };
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const data = Object.fromEntries(new FormData(form));
      if (data._honey) return;
      data._replyto = data.email;
      button.disabled = true;
      say("Sending...", true);
      try {
        const res = await fetch(form.action.replace("formsubmit.co/", "formsubmit.co/ajax/"), {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(data),
        });
        const reply = await res.json().catch(() => ({}));
        if (!res.ok || String(reply.success) !== "true") throw new Error(reply.message || res.status);
        form.reset();
        say("Thanks, your message is on its way. We'll reply by email.", true);
      } catch (error) {
        say("That didn't send, so we've opened your email app with your message in it instead.", false);
        openEmailApp(data);
      } finally {
        button.disabled = false;
      }
    });
  }

  // Facebook feed: Facebook draws the feed at a fixed width, so match it to the space on screen
  document.querySelectorAll(".fb-feed-frame iframe").forEach((frame) => {
    const width = Math.round(Math.min(500, Math.max(180, frame.parentElement.clientWidth)));
    if (width < 500) frame.src = frame.src.replace(/width=\d+/, "width=" + width);
  });

  // Gallery viewer: tap a photo to see it full size; the arrow buttons, arrow keys and Esc work too
  const viewer = document.querySelector(".lightbox");
  const buttons = [...document.querySelectorAll(".photo-grid button")];
  if (viewer && buttons.length && typeof viewer.showModal === "function") {
    const img = viewer.querySelector("img");
    const caption = viewer.querySelector("figcaption");
    let index = 0;
    const show = (i) => {
      index = (i + buttons.length) % buttons.length;
      const thumb = buttons[index].querySelector("img");
      img.src = buttons[index].dataset.full;
      img.alt = thumb.alt;
      caption.textContent = thumb.alt;
    };
    buttons.forEach((button, i) =>
      button.addEventListener("click", () => {
        show(i);
        viewer.showModal();
      }),
    );
    viewer.querySelector(".lightbox-prev").addEventListener("click", () => show(index - 1));
    viewer.querySelector(".lightbox-next").addEventListener("click", () => show(index + 1));
    viewer.querySelector(".lightbox-close").addEventListener("click", () => viewer.close());
    viewer.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") show(index - 1);
      if (e.key === "ArrowRight") show(index + 1);
    });
    viewer.addEventListener("close", () => buttons[index].focus());
  }
})();
