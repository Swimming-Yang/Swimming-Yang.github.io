(() => {
  const HOLD_MS = 2200;
  const MOVE_MS = 600;

  const initializeHeroVideo = () => {
    const video = document.querySelector("[data-hero-video]");
    if (!video) return;
    video.play().catch(() => {});
  };

  const initializeKeywordSlot = () => {
    const windowElement = document.querySelector("[data-slot]");
    const wordsSource = document.querySelector("[data-slot-words]");
    if (!windowElement || !wordsSource) return;

    let words = [];
    try {
      words = JSON.parse(wordsSource.textContent);
    } catch (error) {
      return;
    }
    if (!Array.isArray(words) || words.length < 2) return;

    const strip = windowElement.querySelector(".slot__strip");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const copies = 8;
    const total = words.length * copies;

    strip.textContent = "";
    for (let index = 0; index < total; index += 1) {
      const word = document.createElement("span");
      word.className = "slot__word";
      word.textContent = words[index % words.length];
      if (index > 0) word.setAttribute("aria-hidden", "true");
      strip.append(word);
    }
    windowElement.classList.add("is-ready");

    const measurer = document.createElement("span");
    measurer.className = "slot__word";
    measurer.setAttribute("aria-hidden", "true");
    measurer.style.cssText = "position:absolute;visibility:hidden;height:auto";
    windowElement.parentNode.append(measurer);

    const wordWidth = (text) => {
      measurer.textContent = text;
      return measurer.getBoundingClientRect().width;
    };

    let position = 0;

    const render = (animate) => {
      const itemHeight = strip.firstElementChild.getBoundingClientRect().height;
      strip.style.transition = animate && !reduceMotion ? `transform ${MOVE_MS}ms cubic-bezier(.65, 0, .35, 1)` : "none";
      strip.style.transform = `translateY(${position * itemHeight}px)`;
      windowElement.style.width = `${Math.ceil(wordWidth(words[position % words.length])) + 4}px`;
    };

    render(false);

    const advance = () => {
      position += 1;
      render(true);
      if (position >= total - words.length) {
        window.setTimeout(() => {
          position %= words.length;
          render(false);
        }, MOVE_MS + 50);
      }
    };

    let timer = window.setInterval(advance, HOLD_MS);
    document.addEventListener("visibilitychange", () => {
      window.clearInterval(timer);
      if (!document.hidden) timer = window.setInterval(advance, HOLD_MS);
    });
    window.addEventListener("resize", () => render(false));
  };

  const initializeVisitorStats = () => {
    const stats = document.querySelector("[data-visitor-endpoint]");
    const endpoint = stats?.dataset.visitorEndpoint;
    if (!endpoint) return;

    const setText = (selector, value) => {
      stats.querySelectorAll(selector).forEach((element) => {
        element.textContent = value;
      });
    };

    fetch(endpoint, { headers: { Accept: "application/json" } })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error("visitor request failed"))))
      .then((data) => {
        const format = (value) => new Intl.NumberFormat("en-US").format(Number(value) || 0);
        setText("[data-visitor-today]", format(data.today));
        setText("[data-visitor-total]", format(data.total));
      })
      .catch(() => {
        setText("[data-visitor-today]", "-");
        setText("[data-visitor-total]", "-");
      });
  };

  const initializeReveal = () => {
    const targets = document.querySelectorAll("[data-reveal]");
    if (!targets.length) return;
    if (!("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15 });
    targets.forEach((target) => observer.observe(target));
  };

  document.addEventListener("DOMContentLoaded", () => {
    initializeReveal();
    initializeHeroVideo();
    initializeKeywordSlot();
    initializeVisitorStats();
  });
})();
