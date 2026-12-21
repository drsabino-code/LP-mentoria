document.documentElement.classList.add("is-ready");

/* Variações do hero para teste A/B: index.html?v=2 | ?v=3 | ?v=4
   A versão 1 (recomendada) é a que está escrita no HTML. */
const HERO_VARIANTS = {
  2: {
    headline: "Informação demais e critério de menos travam a sua evolução em HOF.",
    subheadline: "Na Mentoria HOF and Business, você constrói um sistema próprio de decisão clínica baseado em evidência e organiza o consultório para crescer com segurança.",
    bullets: [
      "Filtro científico para separar evidência de tendência de rede social",
      "Plano definido para o caso que foge do protocolo",
      "Gestão, precificação e compliance com especialistas ao seu lado",
    ],
    button: "Quero sair do improviso",
    note: "Mentoria completa com entrada por aplicação. <a href=\"#formatos\">Aulas e Aulas + Hot seats com compra direta.</a>",
    proof: "Coordenador da especialização em HOF da ABO-MA",
  },
  3: {
    headline: "Dez anos de HOF e um doutorado na UNICAMP guiando suas decisões.",
    subheadline: "O Prof. Dr. José Sabino, professor da UFMA e coordenador da especialização da ABO-MA, acompanha seus casos e a gestão da sua clínica todo mês.",
    bullets: [
      "Encontro individual mensal com o mentor",
      "2 hot seats em grupo por mês, gravados",
      "Imersão presencial anual em São Paulo",
      "Equipe com especialista em aceleração de negócios, advogado da saúde e contador",
    ],
    button: "Quero aplicar para a Mentoria",
    note: "<a href=\"#formatos\">Veja também os formatos Aulas e Aulas + Hot seats.</a>",
    proof: "<span class=\"ph\">[NÚMERO DE ALUNOS FORMADOS NA ESPECIALIZAÇÃO DA ABO-MA]</span>",
  },
  4: {
    headline: "Se o caso fugir do protocolo, você sabe o que fazer?",
    subheadline: "A mentoria que ensina critério científico para decidir na cadeira e gestão para fazer a clínica crescer, com acompanhamento mensal do Prof. Dr. José Sabino.",
    bullets: [
      "Diagnóstico 360° antes de qualquer indicação",
      "Manejo de intercorrências planejado",
      "Clínica com processos, preço certo e proteção jurídica",
    ],
    button: "Quero decidir com critério",
    note: "A mentoria completa tem entrada por aplicação.",
    proof: "Doutor pela UNICAMP · CRO-MA 3095",
  },
};

(function applyHeroVariant() {
  const key = new URLSearchParams(window.location.search).get("v");
  const variant = HERO_VARIANTS[key];

  if (!variant) {
    return;
  }

  const set = (name, apply) => {
    const el = document.querySelector(`[data-hero="${name}"]`);
    if (el) {
      apply(el);
    }
  };

  set("headline", (el) => { el.textContent = variant.headline; });
  set("subheadline", (el) => { el.textContent = variant.subheadline; });
  set("button", (el) => { el.textContent = variant.button; });
  set("note", (el) => { el.innerHTML = variant.note; });
  set("proof", (el) => { el.innerHTML = variant.proof; });
  set("bullets", (el) => {
    el.replaceChildren(
      ...variant.bullets.map((text) => {
        const li = document.createElement("li");
        li.textContent = text;
        return li;
      })
    );
  });
  document.documentElement.dataset.heroVariant = key;
})();

const heroVideos = document.querySelectorAll(".hero__video");
const revealMediaItems = document.querySelectorAll(".reveal-media");
const revealSideItems = document.querySelectorAll(".reveal-side");
const revealUpItems = document.querySelectorAll(".reveal-up");
const revealMarkItems = document.querySelectorAll(".reveal-mark");
const revealWriteItems = document.querySelectorAll(".reveal-write");
const faqItems = document.querySelectorAll(".faq-item");

function keepVideoPlaying(video) {
  if (!video) {
    return;
  }

  video.muted = true;
  video.defaultMuted = true;
  video.autoplay = true;
  video.loop = true;
  video.playsInline = true;
  video.controls = false;
  video.setAttribute("muted", "");
  video.setAttribute("autoplay", "");
  video.setAttribute("loop", "");
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "true");
  video.setAttribute("x5-playsinline", "true");
  video.setAttribute("x5-video-player-type", "h5");
  video.setAttribute("x5-video-player-fullscreen", "false");
  video.setAttribute("preload", "auto");
  video.setAttribute("disablepictureinpicture", "");
  video.setAttribute("disableremoteplayback", "");
  video.setAttribute("controlslist", "nodownload nofullscreen noremoteplayback");
  video.removeAttribute("controls");

  const tryPlay = () => {
    video.muted = true;
    video.defaultMuted = true;

    if (video.readyState === 0) {
      video.load();
    }

    const playPromise = video.play();

    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  };

  if (video.readyState >= 2) {
    tryPlay();
  } else {
    video.addEventListener("loadeddata", tryPlay, { once: true });
  }

  video.addEventListener("pause", () => {
    if (!video.ended && document.visibilityState === "visible") {
      tryPlay();
    }
  });

  video.addEventListener("ended", () => {
    video.currentTime = 0;
    tryPlay();
  });

  ["visibilitychange", "pageshow", "focus"].forEach((eventName) => {
    const target = eventName === "focus" ? window : document;

    target.addEventListener(eventName, () => {
      if (document.visibilityState === "visible") {
        tryPlay();
      }
    });
  });

  ["touchstart", "touchend", "click"].forEach((eventName) => {
    window.addEventListener(
      eventName,
      () => {
        tryPlay();
      },
      { passive: true }
    );
  });

  let retryCount = 0;
  const retryTimer = window.setInterval(() => {
    retryCount += 1;

    if (!video.paused) {
      if (retryCount > 10) {
        window.clearInterval(retryTimer);
      }

      return;
    }

    tryPlay();

    if (retryCount >= 20) {
      window.clearInterval(retryTimer);
    }
  }, 1200);
}

heroVideos.forEach(keepVideoPlaying);

function splitRevealNode(node, state) {
  if (node.nodeType === Node.TEXT_NODE) {
    const fragment = document.createDocumentFragment();
    const parts = node.textContent.split(/(\s+)/);

    parts.forEach((part) => {
      if (!part) {
        return;
      }

      if (/^\s+$/.test(part)) {
        fragment.appendChild(document.createTextNode(part));
        return;
      }

      const span = document.createElement("span");
      span.className = "reveal-word";
      span.style.setProperty("--word-index", state.index);
      span.textContent = part;
      state.index += 1;
      fragment.appendChild(span);
    });

    return fragment;
  }

  if (node.nodeType === Node.ELEMENT_NODE) {
    const clone = node.cloneNode(false);

    node.childNodes.forEach((child) => {
      const processedChild = splitRevealNode(child, state);

      if (processedChild) {
        clone.appendChild(processedChild);
      }
    });

    return clone;
  }

  return null;
}

revealWriteItems.forEach((item) => {
  const state = { index: 0 };
  const fragment = document.createDocumentFragment();

  item.childNodes.forEach((child) => {
    const processedChild = splitRevealNode(child, state);

    if (processedChild) {
      fragment.appendChild(processedChild);
    }
  });

  item.replaceChildren(fragment);
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.22,
      rootMargin: "0px 0px -8% 0px",
    }
  );

  revealMediaItems.forEach((item) => revealObserver.observe(item));
  revealSideItems.forEach((item) => revealObserver.observe(item));
  revealUpItems.forEach((item) => revealObserver.observe(item));
  revealMarkItems.forEach((item) => revealObserver.observe(item));
  revealWriteItems.forEach((item) => revealObserver.observe(item));
} else {
  revealMediaItems.forEach((item) => item.classList.add("is-visible"));
  revealSideItems.forEach((item) => item.classList.add("is-visible"));
  revealUpItems.forEach((item) => item.classList.add("is-visible"));
  revealMarkItems.forEach((item) => item.classList.add("is-visible"));
  revealWriteItems.forEach((item) => item.classList.add("is-visible"));
}

faqItems.forEach((item) => {
  const trigger = item.querySelector(".faq-item__trigger");
  const answer = item.querySelector(".faq-item__answer");

  if (!trigger || !answer) {
    return;
  }

  trigger.addEventListener("click", () => {
    const isOpen = item.classList.contains("is-open");

    faqItems.forEach((faqItem) => {
      const faqTrigger = faqItem.querySelector(".faq-item__trigger");
      const faqAnswer = faqItem.querySelector(".faq-item__answer");

      faqItem.classList.remove("is-open");

      if (faqTrigger) {
        faqTrigger.setAttribute("aria-expanded", "false");
      }

      if (faqAnswer) {
        faqAnswer.hidden = true;
      }
    });

    if (!isOpen) {
      item.classList.add("is-open");
      trigger.setAttribute("aria-expanded", "true");
      answer.hidden = false;
    }
  });
});

/* Caixas de seleção que se preenchem conforme a rolagem */
(function () {
  const lists = document.querySelectorAll("[data-scroll-check]");
  const items = [];

  lists.forEach((list) => {
    list.querySelectorAll("li").forEach((li) => items.push(li));
  });

  if (!items.length) {
    return;
  }

  function updateChecks() {
    const trigger = window.innerHeight * 0.68;

    items.forEach((li) => {
      const rect = li.getBoundingClientRect();
      li.classList.toggle("is-checked", rect.top < trigger);
    });
  }

  let ticking = false;

  window.addEventListener(
    "scroll",
    () => {
      if (ticking) {
        return;
      }

      ticking = true;
      window.requestAnimationFrame(() => {
        updateChecks();
        ticking = false;
      });
    },
    { passive: true }
  );

  window.addEventListener("resize", updateChecks);
  updateChecks();
})();
