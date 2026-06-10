(function () {
  "use strict";

  const CONFIG = {

    testMode: false,
    unlockDate: "2026-06-13T00:00:00+02:00",
    storageKey: "checkpoint-progress-v11",
    playerKey: "checkpoint-player-v11",
    finalCode: "A1406Z"
  };

  const missions = [
    {
      id: "preparacion",
      number: "01",
      title: "Preparación",
      time: "Antes de salir",
      location: "Inventario inicial",
      text: "Antes de empezar la ruta hay que preparar la mochila. Ropa cómoda, ideal para el movimiento. Algo más stylish, para lo que viene después. Algo spicy para la noche. Cargador, DNI, ganas de jugar y cero preguntas sobre el destino.",
      riddleTitle: "Primer fragmento cifrado",
      riddle: "Soy el inicio. Soy quien comenzó la aventura y quien la observa desde el otro lado. Comienza desde el principio.",
      fragment: "A",
      acceptedAnswers: ["A"],
      item: {
        icon: "🎒",
        title: "Mochila lista",
        description: "Ropa cómoda + noche + cero preguntas"
      }
    },
    {
      id: "salida",
      number: "02",
      title: "Salida",
      time: "12:00",
      location: "Punto de partida",
      text: "Arranca la ruta. La piloto no necesita saber el destino todavía: basta con seguir la señal de su copiloto.",
      riddleTitle: null,
      riddle: null,
      fragment: null,
      acceptedAnswers: [],
      item: {
        icon: "🧭",
        title: "Coordenadas",
        description: "Ruta iniciada"
      }
    },
    {
      id: "checkin",
      number: "03",
      title: "Base desbloqueada",
      time: "Antes del bloque principal",
      location: "Attica21 · Enrique Mariñas Romero 34A",
      text: "Primera parada táctica para dejar cosas, asegurar la habitación y moverse ligeros durante la tarde.",
      riddleTitle: "Segundo fragmento cifrado",
      riddle: "Soy el número del amor. Pero para ti marco el día en que empezó algo mucho más importante que esta aventura. Busca en tu interior esa chispa que lo inició todo.",
      fragment: "14",
      acceptedAnswers: ["14", "CATORCE"],
      item: {
        icon: "🏨",
        title: "Llave de base",
        description: "Checkpoint seguro"
      }
    },
    {
      id: "comida",
      number: "04",
      title: "Carga rápida",
      time: "Comida sencilla",
      location: "Zona ciudad / Marineda",
      text: "Nada de liarse demasiado: comer algo práctico para llegar con energía al bloque fuerte.",
      riddleTitle: null,
      riddle: null,
      fragment: null,
      acceptedAnswers: [],
      item: {
        icon: "🍟",
        title: "Energía",
        description: "+25 stamina"
      }
    },
    {
      id: "arcade",
      number: "05",
      title: "Arcade Zone",
      time: "Tarde",
      location: "Marineda",
      text: "La fase obligatoria: recreativas, máquinas, luces, piques absurdos y monedas imaginarias hasta que el marcador decida.",
      riddleTitle: null,
      riddle: null,
      fragment: null,
      acceptedAnswers: [],
      item: {
        icon: "🕹️",
        title: "Crédito extra",
        description: "Zona principal"
      }
    },
    {
      id: "escape",
      number: "06",
      title: "Escape Mission",
      time: "18:20 - 19:20",
      location: "Reserva confirmada",
      text: "Una hora para resolver, sospechar, discutir teorías malas y salir con dignidad. O sin ella, pero salir.",
      riddleTitle: "Tercer fragmento cifrado",
      riddle: "Me conocen como el mes del verano, pero para ti, solo para ti, simbolizo la llegada de lo insólito. Búscame en el calendario, pues soy donde todo dió comienzo.",
      fragment: "06",
      acceptedAnswers: ["06", "6", "JUNIO"],
      item: {
        icon: "🔐",
        title: "Clave",
        description: "Misión crítica"
      }
    },
    {
      id: "bonus",
      number: "07",
      title: "Bonus Stage",
      time: "A elección",
      location: "Según energía disponible",
      text: "La jugadora elige: Las actividades están para disfrutarse. Esta pantalla no tiene una única respuesta correcta.",
      riddleTitle: null,
      riddle: null,
      fragment: null,
      acceptedAnswers: [],
      item: {
        icon: "✨",
        title: "Comodín",
        description: "Elección libre"
      }
    },
    {
      id: "cena",
      number: "08",
      title: "Cena",
      time: "Noche",
      location: "YOLO Burger · objetivo previsto",
      text: "Bajada de revoluciones, hamburguesa y recapitulación oficial de todos los fallos cometidos durante la partida.",
      riddleTitle: null,
      riddle: null,
      fragment: null,
      acceptedAnswers: [],
      item: {
        icon: "🍔",
        title: "Loot",
        description: "Cena desbloqueada"
      }
    },
    {
      id: "noche",
      number: "09",
      title: "Checkpoint nocturno",
      time: "Después de cenar",
      location: "Base privada",
      text: "Fin de la ruta pública. Pantalla privada desbloqueada. Sin más instrucciones en abierto.",
      riddleTitle: "Último fragmento cifrado",
      riddle: "Si la primera pista era el Inicio, yo soy quién le da sentido y término a la aventura, porque junto al principio, siempre viene, irremediablemente, el final",
      fragment: "Z",
      acceptedAnswers: ["Z"],
      item: {
        icon: "🌙",
        title: "Pantalla final",
        description: "Modo privado"
      }
    }
  ];

  const state = {
    soundEnabled: false,
    completed: new Set(loadProgress()),
    finalUnlocked: localStorage.getItem(CONFIG.storageKey + "-final") === "true",
    finalLevelVisible: localStorage.getItem(CONFIG.storageKey + "-final-visible") === "true",
    activeModalMissionId: null,
    accessInitialized: false,
    countdownTimer: null,
    toastTimer: null
  };

  const els = {
    lockScreen: document.getElementById("lockScreen"),
    startScreen: document.getElementById("startScreen"),
    gameScreen: document.getElementById("gameScreen"),
    days: document.getElementById("days"),
    hours: document.getElementById("hours"),
    minutes: document.getElementById("minutes"),
    seconds: document.getElementById("seconds"),
    lockStatusText: document.getElementById("lockStatusText"),
    playerForm: document.getElementById("playerForm"),
    playerName: document.getElementById("playerName"),
    skipStart: document.getElementById("skipStart"),
    welcomeTitle: document.getElementById("welcomeTitle"),
    soundToggle: document.getElementById("soundToggle"),
    progressValue: document.getElementById("progressValue"),
    progressBar: document.getElementById("progressBar"),
    inventoryList: document.getElementById("inventoryList"),
    missionList: document.getElementById("missionList"),
    resetGame: document.getElementById("resetGame"),
    toast: document.getElementById("toast"),
    finalSection: document.querySelector(".final-section"),
    sounds: {
      start: document.getElementById("soundStart"),
      unlock: document.getElementById("soundUnlock"),
      error: document.getElementById("soundError"),
      final: document.getElementById("soundFinal"),
      bonus: document.getElementById("soundBonus"),
      ambient: document.getElementById("soundAmbient")
    }
  };

  init();

  function init() {
    enhanceHead();
    enhanceFinalSection();
    createRiddleModal();
    bindEvents();
    renderCountdown();

    state.countdownTimer = window.setInterval(function () {
      renderCountdown();
    }, 1000);
  }

  function enhanceHead() {
    if (!document.querySelector('link[rel="icon"]')) {
      const favicon = document.createElement("link");
      favicon.rel = "icon";
      favicon.href = "data:,";
      document.head.appendChild(favicon);
    }
  }

  function enhanceFinalSection() {
    if (!els.finalSection) {
      return;
    }

    els.finalSection.id = "finalLevelSection";
    els.finalSection.classList.add("legacy-final-section-hidden");
    els.finalSection.innerHTML = "";
  }

  function createRiddleModal() {
    if (document.getElementById("riddleModal")) {
      return;
    }

    const modal = document.createElement("div");
    modal.id = "riddleModal";
    modal.className = "modal-overlay";
    modal.setAttribute("aria-hidden", "true");

    modal.innerHTML = [
      '<div class="modal-card" role="dialog" aria-modal="true" aria-labelledby="riddleModalTitle">',
      '<button id="closeRiddleModal" class="modal-close" type="button" aria-label="Cerrar acertijo">×</button>',
      '<p class="eyebrow">Acertijo de nivel</p>',
      '<h2 id="riddleModalTitle">Fragmento cifrado</h2>',
      '<p id="riddleModalText" class="modal-riddle-text"></p>',
      '<form id="riddleForm" class="modal-form">',
      '<label for="riddleAnswer">Respuesta</label>',
      '<input id="riddleAnswer" class="mobile-safe-input" type="text" inputmode="text" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Toca aquí y escribe la respuesta" />',
      '<button class="main-button" type="submit">Validar respuesta</button>',
      '<p id="riddleFeedback" class="modal-feedback"></p>',
      '</form>',
      '</div>'
    ].join("");

    document.body.appendChild(modal);
  }

  function bindEvents() {
    els.playerForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const value = els.playerName.value.trim();
      blurActiveElement();
      startGame(value || "Player 2");
    });

    els.skipStart.addEventListener("click", function () {
      blurActiveElement();
      startGame("Player 2");
    });

    els.soundToggle.addEventListener("click", toggleSound);

    document.addEventListener("click", function (event) {
      const completeButton = event.target.closest('[data-action="complete"]');

      if (completeButton) {
        event.preventDefault();
        handleMissionAction(completeButton.getAttribute("data-id"));
        return;
      }

      const goFinalButton = event.target.closest('[data-action="go-final"]');

      if (goFinalButton) {
        event.preventDefault();
        goToFinalLevel();
        return;
      }

      const focusFinalButton = event.target.closest("#focusFinalCode");

      if (focusFinalButton) {
        event.preventDefault();
        focusFinalCodeInput();
        return;
      }

      const closeModalButton = event.target.closest("#closeRiddleModal");

      if (closeModalButton) {
        event.preventDefault();
        closeRiddleModal();
        return;
      }

      const modalOverlay = event.target.closest("#riddleModal");

      if (modalOverlay && event.target.id === "riddleModal") {
        closeRiddleModal();
      }
    });

    document.addEventListener("submit", function (event) {
      if (event.target.matches("#finalCodeForm")) {
        event.preventDefault();
        checkFinalCode();
        return;
      }

      if (event.target.matches("#riddleForm")) {
        event.preventDefault();
        checkRiddleAnswer();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeRiddleModal();
      }
    });

    document.addEventListener("click", function (event) {
      const resetButton = event.target.closest("#resetGame");

      if (!resetButton) {
        return;
      }

      event.preventDefault();
      resetProgress();
    });
  }

  function renderCountdown() {
    if (CONFIG.testMode) {
      initializeAccessOnce();
      return;
    }

    const target = new Date(CONFIG.unlockDate).getTime();
    const now = Date.now();
    const diff = target - now;

    if (diff <= 0) {
      initializeAccessOnce();
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    els.days.textContent = pad(days);
    els.hours.textContent = pad(hours);
    els.minutes.textContent = pad(minutes);
    els.seconds.textContent = pad(seconds);
    els.lockStatusText.textContent = "Acceso programado para el 13/06/2026 a las 00:00.";

    setActiveScreen("lock");
  }

  function initializeAccessOnce() {
    if (state.accessInitialized) {
      return;
    }

    state.accessInitialized = true;

    if (state.countdownTimer) {
      window.clearInterval(state.countdownTimer);
      state.countdownTimer = null;
    }

    showStartOrGame();
  }

  function showStartOrGame() {
    const savedPlayer = localStorage.getItem(CONFIG.playerKey);

    if (savedPlayer) {
      startGame(savedPlayer, { silent: true });
      return;
    }

    setActiveScreen("start");
  }

  function setActiveScreen(screen) {
    blurActiveElement();

    const map = {
      lock: els.lockScreen,
      start: els.startScreen,
      game: els.gameScreen
    };

    Object.keys(map).forEach(function (key) {
      const element = map[key];
      const isActive = key === screen;

      element.classList.toggle("is-active", isActive);
      element.setAttribute("aria-hidden", String(!isActive));

      if ("inert" in element) {
        element.inert = !isActive;
      }
    });
  }

  function startGame(playerName, options) {
    const safeName = sanitizeName(playerName);

    localStorage.setItem(CONFIG.playerKey, safeName);
    els.welcomeTitle.textContent = "Bienvenida, " + safeName;

    setActiveScreen("game");
    renderGame();

    if (!options || !options.silent) {
      state.soundEnabled = true;
      els.soundToggle.textContent = "Sonido: ON";
      playSound("start");
      tryStartAmbient();
      showToast("Partida iniciada. Nivel 01 desbloqueado.");
    }
  }

  function renderGame() {
    renderInventory();
    renderMissions();
    renderProgress();
  }

  function renderInventory() {
    const inventorySection = els.inventoryList ? els.inventoryList.closest(".inventory-section") : null;

    if (inventorySection) {
      inventorySection.classList.add("is-hidden");
    }

    if (els.inventoryList) {
      els.inventoryList.innerHTML = "";
    }
  }

  function renderMissions() {
    const currentIndex = getCurrentMissionIndex();

    if (currentIndex >= missions.length) {
      els.missionList.innerHTML = renderCompletedPublicRoute();

      if (state.finalLevelVisible) {
        els.missionList.insertAdjacentHTML("beforeend", renderInlineFinalLevel());
      }

      return;
    }

    const mission = missions[currentIndex];
    const buttonLabel = mission.fragment ? "Resolver acertijo" : "Completar nivel";

    els.missionList.innerHTML = [
      '<article class="mission-card current-level" data-mission-id="' + escapeHtml(mission.id) + '">',
      '<div class="mission-number">' + escapeHtml(mission.number) + '</div>',
      '<div class="mission-content">',
      '<p class="eyebrow">Nivel actual</p>',
      '<h3>' + escapeHtml(mission.title) + '</h3>',
      '<div class="mission-meta"><span>' + escapeHtml(mission.time) + '</span><span>' + escapeHtml(mission.location) + '</span></div>',
      '<p>' + escapeHtml(mission.text) + '</p>',
      renderLockedClueNotice(mission),
      renderUnlockReward(mission),
      '<div class="mission-actions">',
      '<button class="mission-button" type="button" data-action="complete" data-id="' + escapeHtml(mission.id) + '">' + buttonLabel + '</button>',
      '</div>',
      '</div>',
      '</article>',
      renderNextLockedTeaser(currentIndex)
    ].join("");
  }

  function renderCompletedPublicRoute() {
    const rewards = missions.map(function (mission) {
      return [
        '<li class="completed-reward-row">',
        '<span class="completed-icon">' + mission.item.icon + '</span>',
        '<span class="completed-name">' + escapeHtml(mission.item.title) + '</span>',
        mission.fragment
          ? '<span class="completed-code">' + escapeHtml(mission.fragment) + '</span>'
          : '<span class="completed-code completed-code-empty"></span>',
        '</li>'
      ].join("");
    }).join("");

    return [
      '<article class="mission-card current-level is-complete route-complete-card">',
      '<div class="mission-number">OK</div>',
      '<div class="mission-content">',
      '<p class="eyebrow">Ruta completada</p>',
      '<h3>Todas las misiones públicas están completadas</h3>',
      '<p>Ya puedes intentar desbloquear la pantalla final con los fragmentos que has ido reuniendo durante la partida.</p>',
      '<div class="completed-rewards">',
      '<span>Objetos desbloqueados durante la partida</span>',
      '<ul>',
      rewards,
      '</ul>',
      '</div>',
      '<button class="mission-button mission-link-button" type="button" data-action="go-final">Ir al Final Level</button>',
      '</div>',
      '</article>'
    ].join("");
  }

  function renderInlineFinalLevel() {
    if (state.finalUnlocked) {
      const playerName = localStorage.getItem(CONFIG.playerKey) || "Player 2";

      return [
        '<article id="inlineFinalLevel" class="terminal-card inline-final-level final-ending-card">',
        '<span class="final-ok">Final Level completado</span>',
        '<div class="final-ending-icon">🌅</div>',
        '<h3>Final Level: Domingo</h3>',
        '<p>Lo lograste, ' + escapeHtml(playerName) + '. Has completado todos los niveles.</p>',
        '<p>El último plan es el más sencillo y el más bonito: un domingo tranquilo, sin reloj, rodeada de la gente que te quiere.</p>',
        '<p>Gracias por aceptar ser mi Player 2. Que empiece la partida de verdad.</p>',
        '<p class="game-cleared">GAME CLEARED 🤍</p>',
        '<strong class="birthday-line">¡FELIZ CUMPLE! 🌐</strong>',
        '<strong class="love-line">TE AMO 💗</strong>',
        '<div class="heart-line">💖 💎 💜</div>',
        '</article>'
      ].join("");
    }

    return [
      '<article id="inlineFinalLevel" class="terminal-card inline-final-level">',
      '<p class="eyebrow">Final Level</p>',
      '<h2>Última pantalla bloqueada</h2>',
      '<p>Has reunido los cuatro fragmentos. Ahora toca introducir el código completo.</p>',
      '<form id="finalCodeForm" class="final-code-form">',
      '<div class="riddle-box final-riddle">',
      '<span>Pista final</span>',
      '<p>Has reunido cuatro fragmentos. No los ordenes por dificultad. Ordénalos como empezó todo: quien prepara la partida, el día, el mes y quien la completa.</p>',
      '<strong>Formato: inicial · día · mes · inicial</strong>',
      '</div>',
      '<label for="finalCodeInput">Introduce el código secreto</label>',
      '<input id="finalCodeInput" class="mobile-safe-input" type="text" inputmode="text" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="Toca aquí y escribe el código" maxlength="16" />',
      '<button id="focusFinalCode" class="ghost-button" type="button">Tocar para escribir código</button>',
      '<button class="main-button" type="submit">Desbloquear final</button>',
      '<p id="finalCodeFeedback" class="final-code-feedback"></p>',
      '</form>',
      '</article>'
    ].join("");
  }

  function renderLockedClueNotice(mission) {
    if (!mission.fragment) {
      return "";
    }

    return [
      '<div class="locked-clue-box">',
      '<span>Acertijo protegido</span>',
      '<p>Este nivel contiene una pieza del código final. Pulsa resolver para abrir el acertijo.</p>',
      '</div>'
    ].join("");
  }

  function renderUnlockReward(mission) {
    if (mission.fragment) {
      return [
        '<div class="unlock-reward is-ciphered">',
        '<span class="unlock-reward-title">Recompensa cifrada</span>',
        '<div class="unlock-reward-main">',
        '<span class="unlock-reward-icon">🧩</span>',
        '<div>',
        '<strong>Objeto y fragmento ocultos</strong>',
        '<span>Supera el acertijo para revelar la recompensa de este nivel.</span>',
        '<p>Fragmento cifrado: <b>???</b></p>',
        '</div>',
        '</div>',
        '</div>'
      ].join("");
    }

    return [
      '<div class="unlock-reward">',
      '<span class="unlock-reward-title">Al completar este nivel desbloqueas</span>',
      '<div class="unlock-reward-main">',
      '<span class="unlock-reward-icon">' + mission.item.icon + '</span>',
      '<div>',
      '<strong>' + escapeHtml(mission.item.title) + '</strong>',
      '<span>' + escapeHtml(mission.item.description) + '</span>',
      '<p>Este nivel no contiene fragmento del código final.</p>',
      '</div>',
      '</div>',
      '</div>'
    ].join("");
  }

  function renderNextLockedTeaser(currentIndex) {
    const next = missions[currentIndex + 1];

    if (!next) {
      return [
        '<article class="mission-card next-locked">',
        '<div class="mission-number">??</div>',
        '<div class="mission-content">',
        '<p class="eyebrow">Siguiente pantalla</p>',
        '<h3>Final Level cifrado</h3>',
        '<p>Completa el nivel actual para revelar el acceso final.</p>',
        '<span class="lock-badge">Información bloqueada</span>',
        '</div>',
        '</article>'
      ].join("");
    }

    return [
      '<article class="mission-card next-locked">',
      '<div class="mission-number">??</div>',
      '<div class="mission-content">',
      '<p class="eyebrow">Siguiente pantalla</p>',
      '<h3>Información cifrada</h3>',
      '<p>Completa el nivel actual para revelar el siguiente checkpoint.</p>',
      '<span class="lock-badge">Datos ocultos</span>',
      '</div>',
      '</article>'
    ].join("");
  }

  function handleMissionAction(id) {
    const mission = getMissionById(id);

    if (!mission) {
      playSound("error");
      showToast("Nivel no encontrado.");
      return;
    }

    const missionIndex = missions.findIndex(function (item) {
      return item.id === id;
    });

    if (missionIndex !== getCurrentMissionIndex()) {
      playSound("error");
      showToast("Esa misión todavía está bloqueada.");
      return;
    }

    if (mission.fragment) {
      openRiddleModal(mission);
      return;
    }

    completeMission(id);
  }

  function openRiddleModal(mission) {
    const modal = document.getElementById("riddleModal");
    const title = document.getElementById("riddleModalTitle");
    const text = document.getElementById("riddleModalText");
    const input = document.getElementById("riddleAnswer");
    const feedback = document.getElementById("riddleFeedback");

    if (!modal || !title || !text || !input || !feedback) {
      playSound("error");
      showToast("No se pudo abrir el acertijo.");
      return;
    }

    state.activeModalMissionId = mission.id;

    title.textContent = mission.riddleTitle || "Fragmento cifrado";
    text.textContent = mission.riddle || "Resuelve el acertijo para continuar.";
    input.value = "";
    feedback.textContent = "";

    modal.classList.add("is-visible");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeRiddleModal() {
    const modal = document.getElementById("riddleModal");

    if (!modal || !modal.classList.contains("is-visible")) {
      return;
    }

    modal.classList.remove("is-visible");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    state.activeModalMissionId = null;
    blurActiveElement();
  }

  function checkRiddleAnswer() {
    const mission = getMissionById(state.activeModalMissionId);
    const input = document.getElementById("riddleAnswer");
    const feedback = document.getElementById("riddleFeedback");

    if (!mission || !input || !feedback) {
      return;
    }

    const answer = normalizeAnswer(input.value);
    const accepted = mission.acceptedAnswers.some(function (item) {
      return normalizeAnswer(item) === answer;
    });

    if (!accepted) {
      playSound("error");
      feedback.textContent = "Respuesta incorrecta. Vuelve a leer la pista con calma.";
      input.classList.add("is-error");

      setTimeout(function () {
        input.classList.remove("is-error");
      }, 650);

      return;
    }

    closeRiddleModal();
    completeMission(mission.id);
  }

  function completeMission(id) {
    const missionIndex = missions.findIndex(function (mission) {
      return mission.id === id;
    });

    if (missionIndex < 0 || missionIndex !== getCurrentMissionIndex()) {
      playSound("error");
      showToast("Esa misión todavía está bloqueada.");
      return;
    }

    const mission = missions[missionIndex];

    state.completed.add(id);
    saveProgress();
    renderGame();

    if (id === "bonus") {
      playSound("bonus");
    } else if (missionIndex === missions.length - 1) {
      playSound("final");
    } else {
      playSound("unlock");
    }

    if (mission.fragment) {
      showToast("Fragmento cifrado obtenido: " + mission.fragment);
    } else {
      showToast("Objeto desbloqueado: " + mission.item.title);
    }
  }

  function renderProgress() {
    const percent = Math.round((state.completed.size / missions.length) * 100);

    els.progressValue.textContent = percent + "%";
    els.progressBar.style.width = percent + "%";
  }

  function getCurrentMissionIndex() {
    for (let i = 0; i < missions.length; i += 1) {
      if (!state.completed.has(missions[i].id)) {
        return i;
      }
    }

    return missions.length;
  }

  function goToFinalLevel() {
    state.finalLevelVisible = true;
    localStorage.setItem(CONFIG.storageKey + "-final-visible", "true");

    renderGame();

    setTimeout(function () {
      const final = document.getElementById("inlineFinalLevel");

      if (!final) {
        showToast("Final Level no encontrado.");
        playSound("error");
        return;
      }

      final.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

      showToast("Final Level revelado.");
    }, 80);
  }

  function checkFinalCode() {
    const input = document.getElementById("finalCodeInput");
    const feedback = document.getElementById("finalCodeFeedback");

    if (!input || !feedback) {
      return;
    }

    const value = normalizeCode(input.value);

    if (value === CONFIG.finalCode) {
      state.finalUnlocked = true;
      state.finalLevelVisible = true;

      localStorage.setItem(CONFIG.storageKey + "-final", "true");
      localStorage.setItem(CONFIG.storageKey + "-final-visible", "true");

      playSound("final");
      showToast("Código aceptado. Final Level desbloqueado.");

      renderGame();

      setTimeout(function () {
        const final = document.getElementById("inlineFinalLevel");

        if (final) {
          final.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 80);

      return;
    }

    playSound("error");
    feedback.textContent = "Código incorrecto. Pista: una inicial, dos números de una fecha importante y una última inicial.";
    input.classList.add("is-error");

    setTimeout(function () {
      input.classList.remove("is-error");
    }, 650);
  }

  function focusFinalCodeInput(options) {
    const input = document.getElementById("finalCodeInput");

    if (!input) {
      if (!options || !options.silent) {
        showToast("Todavía no está disponible el código final.");
        playSound("error");
      }

      return;
    }

    input.removeAttribute("disabled");
    input.removeAttribute("readonly");

    input.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }

  function normalizeCode(value) {
    return String(value || "")
      .trim()
      .toUpperCase()
      .replace(/[\s-]/g, "");
  }

  function normalizeAnswer(value) {
    return String(value || "")
      .trim()
      .toUpperCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[\s\-_.]/g, "");
  }

  function getMissionById(id) {
    return missions.find(function (mission) {
      return mission.id === id;
    });
  }

  function resetProgress() {
    localStorage.removeItem(CONFIG.storageKey);
    localStorage.removeItem(CONFIG.storageKey + "-final");
    localStorage.removeItem(CONFIG.storageKey + "-final-visible");

    state.completed = new Set();
    state.finalUnlocked = false;
    state.finalLevelVisible = false;

    closeRiddleModal();
    renderGame();
    playSound("error");
    showToast("Progreso reiniciado en este dispositivo.");
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(CONFIG.storageKey);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }

  function saveProgress() {
    localStorage.setItem(CONFIG.storageKey, JSON.stringify(Array.from(state.completed)));
  }

  function toggleSound() {
    state.soundEnabled = !state.soundEnabled;
    els.soundToggle.textContent = "Sonido: " + (state.soundEnabled ? "ON" : "OFF");

    if (state.soundEnabled) {
      playSound("start");
      tryStartAmbient();
      showToast("Sonido activado.");
    } else {
      pauseAmbient();
      showToast("Sonido desactivado.");
    }
  }

  function playSound(name) {
    if (!state.soundEnabled && name !== "start") {
      return;
    }

    const audio = els.sounds[name];

    if (!audio) {
      return;
    }

    try {
      audio.currentTime = 0;
      const promise = audio.play();

      if (promise && typeof promise.catch === "function") {
        promise.catch(function () {});
      }
    } catch (error) {}
  }

  function tryStartAmbient() {
    if (!state.soundEnabled) {
      return;
    }

    const ambient = els.sounds.ambient;

    if (!ambient) {
      return;
    }

    ambient.volume = 0.18;

    const promise = ambient.play();

    if (promise && typeof promise.catch === "function") {
      promise.catch(function () {});
    }
  }

  function pauseAmbient() {
    const ambient = els.sounds.ambient;

    if (ambient) {
      ambient.pause();
    }
  }

  function showToast(message) {
    window.clearTimeout(state.toastTimer);

    els.toast.textContent = message;
    els.toast.classList.add("is-visible");

    state.toastTimer = window.setTimeout(function () {
      els.toast.classList.remove("is-visible");
    }, 2600);
  }

  function sanitizeName(value) {
    const cleaned = String(value || "Player 2")
      .replace(/[<>"'`]/g, "")
      .replace(/\s+/g, " ")
      .trim();

    return cleaned || "Player 2";
  }

  function blurActiveElement() {
    const active = document.activeElement;

    if (active && typeof active.blur === "function") {
      active.blur();
    }
  }

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function pad(value) {
    return String(value).padStart(2, "0");
  }

  window.CheckpointApp = {
    goToFinalLevel: goToFinalLevel,
    renderGame: renderGame,
    resetProgress: resetProgress
  };
})();