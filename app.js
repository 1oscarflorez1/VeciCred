const clients = [
  {
    name: "Paula Rios",
    rank: "A",
    points: 920,
    score: 94,
    amount: 1200000,
    funded: 900000,
    term: "8 meses",
    purpose: "Compra de equipos para emprendimiento de alimentos.",
    history: "9 prestamos completados, 0 retrasos.",
    status: "Alta prioridad",
    contributors: [
      ["Valentina Soto", 350000],
      ["Miguel Rojas", 300000],
      ["Camila Bernal", 250000],
    ],
  },
  {
    name: "Laura Sanchez",
    rank: "A",
    points: 840,
    score: 91,
    amount: 1500000,
    funded: 600000,
    term: "10 meses",
    purpose: "Adecuacion de local para servicios de belleza.",
    history: "7 prestamos completados, 0 retrasos.",
    status: "Perfil premium",
    contributors: [
      ["Sergio Alvarez", 300000],
      ["Nicolas Marin", 300000],
    ],
  },
  {
    name: "Andres Mora",
    rank: "A",
    points: 1010,
    score: 96,
    amount: 2000000,
    funded: 1450000,
    term: "12 meses",
    purpose: "Expansion de ruta de distribucion para negocio familiar.",
    history: "12 prestamos completados, 0 retrasos.",
    status: "Maxima reputacion",
    contributors: [
      ["Diana Castro", 600000],
      ["Rafael Ortiz", 500000],
      ["Sergio Alvarez", 350000],
    ],
  },
  {
    name: "Mariana Torres",
    rank: "B",
    points: 420,
    score: 82,
    amount: 500000,
    funded: 360000,
    term: "6 meses",
    purpose: "Compra de inventario para tienda de barrio.",
    history: "4 prestamos completados, 0 retrasos.",
    status: "Buen historial",
    contributors: [
      ["Valentina Soto", 200000],
      ["Camila Bernal", 160000],
    ],
  },
  {
    name: "Daniela Gomez",
    rank: "B",
    points: 610,
    score: 88,
    amount: 450000,
    funded: 150000,
    term: "5 meses",
    purpose: "Capital de trabajo para ventas por catalogo.",
    history: "5 prestamos completados, 1 retraso leve.",
    status: "En crecimiento",
    contributors: [["Nicolas Marin", 150000]],
  },
  {
    name: "Carlos Mejia",
    rank: "B",
    points: 730,
    score: 89,
    amount: 500000,
    funded: 300000,
    term: "6 meses",
    purpose: "Herramientas para taller de reparacion.",
    history: "6 prestamos completados, 0 retrasos.",
    status: "Cerca de Ranking A",
    contributors: [
      ["Rafael Ortiz", 180000],
      ["Sergio Alvarez", 120000],
    ],
  },
  {
    name: "Juan Camilo Perez",
    rank: "C",
    points: 100,
    score: 68,
    amount: 100000,
    funded: 40000,
    term: "3 meses",
    purpose: "Reparacion de motocicleta para trabajo.",
    history: "1 prestamo completado, 0 retrasos.",
    status: "Cliente nuevo",
    contributors: [["Diana Castro", 40000]],
  },
  {
    name: "Sofia Vargas",
    rank: "C",
    points: 0,
    score: 55,
    amount: 90000,
    funded: 20000,
    term: "2 meses",
    purpose: "Compra inicial de insumos para postres.",
    history: "Sin prestamos completados todavia.",
    status: "Primer prestamo",
    contributors: [["Miguel Rojas", 20000]],
  },
  {
    name: "Mateo Ruiz",
    rank: "C",
    points: 250,
    score: 72,
    amount: 100000,
    funded: 80000,
    term: "4 meses",
    purpose: "Insumos para produccion agricola pequena.",
    history: "2 prestamos completados, 0 retrasos.",
    status: "Por subir a Ranking B",
    contributors: [
      ["Camila Bernal", 50000],
      ["Nicolas Marin", 30000],
    ],
  },
];

const lenders = [
  { name: "Sergio Alvarez", rank: "B", points: 640, score: 86, funds: 1350000, successfulLoans: 11, yield: 132400 },
  { name: "Valentina Soto", rank: "A", points: 980, score: 95, funds: 2300000, successfulLoans: 24, yield: 310000 },
  { name: "Miguel Rojas", rank: "C", points: 190, score: 71, funds: 380000, successfulLoans: 3, yield: 28600 },
  { name: "Camila Bernal", rank: "B", points: 520, score: 84, funds: 920000, successfulLoans: 8, yield: 86400 },
  { name: "Diana Castro", rank: "A", points: 1120, score: 97, funds: 3100000, successfulLoans: 31, yield: 455000 },
  { name: "Nicolas Marin", rank: "C", points: 260, score: 74, funds: 510000, successfulLoans: 4, yield: 34200 },
  { name: "Rafael Ortiz", rank: "B", points: 780, score: 90, funds: 1700000, successfulLoans: 16, yield: 198000 },
];

const investments = [
  ["Paula Rios", "A", 250000, "Pagando a tiempo", 32500],
  ["Mariana Torres", "B", 200000, "Activo", 26000],
  ["Carlos Mejia", "B", 120000, "Activo", 15600],
  ["Mateo Ruiz", "C", 50000, "Completado", 6500],
  ["Andres Mora", "A", 350000, "Pagando a tiempo", 45500],
  ["Daniela Gomez", "B", 150000, "Activo", 18750],
];

const yields = [
  ["Mayo 2026", "Paula Rios", 32500, "+45 pts"],
  ["Abril 2026", "Carlos Mejia", 15600, "+25 pts"],
  ["Marzo 2026", "Laura Sanchez", 18400, "+30 pts"],
  ["Febrero 2026", "Andres Mora", 45500, "+55 pts"],
  ["Enero 2026", "Mateo Ruiz", 6500, "+15 pts"],
];

const formatter = new Intl.NumberFormat("es-CO");
let selectedLoan = clients[3];
let activeRankFilter = "all";
let currentLender = lenders[0];

const PRODUCTIVE_KEYWORDS = [
  "negocio",
  "emprendimiento",
  "tienda",
  "taller",
  "herramienta",
  "inventario",
  "insumo",
  "produccion",
  "distribucion",
  "expansion",
  "maquinaria",
  "equipo",
  "reparacion",
  "servicio",
  "venta",
  "local",
  "comercio",
  "trabajo",
  "agricola",
  "manufactura",
  "fabricacion",
  "transporte",
  "logistica",
  "arriendo",
  "arrendo",
];

const REJECTED_KEYWORDS = [
  "vacacion",
  "viaje",
  "deuda",
  "personal",
  "entretenimiento",
  "diversion",
  "diversión",
  "ropa",
  "celular",
  "telefono",
  "fiesta",
  "regalo",
  "prestamo personal",
];

const RANK_LIMITS = { C: 100000, B: 500000, A: 2000000 };

const POINT_EVENTS = {
  LOAN_COMPLETED: 100,
  MONTHLY_ON_TIME: 25,
  FUNDED_LOAN_PAID: 15,
  PROFILE_COMPLETE: 5,
  FIRST_REQUEST: 5,
};

const SCORE_EVENTS = {
  PAYMENT_ON_TIME: +3,
  MONTHLY_ACTIVITY: +1,
  DELAY_1_7: -10,
  DELAY_8_30: -25,
  TOTAL_DEFAULT: -50,
  INVALID_REQUEST: -5,
};

const RANK_THRESHOLDS = { C: 0, B: 300, A: 800 };
let loanRequestStep = 1;

function getRankFromPoints(points) {
  if (points >= RANK_THRESHOLDS.A) return "A";
  if (points >= RANK_THRESHOLDS.B) return "B";
  return "C";
}

function getPointsToNextRank(rank, points) {
  if (rank === "A") return null;
  const target = rank === "B" ? RANK_THRESHOLDS.A : RANK_THRESHOLDS.B;
  return Math.max(0, target - points);
}

function applyPointEvent(person, eventKey) {
  person.points += POINT_EVENTS[eventKey] || 0;
  const newRank = getRankFromPoints(person.points);
  if (newRank !== person.rank) {
    person.rank = newRank;
    return true;
  }
  return false;
}

function applyScoreEvent(person, eventKey) {
  person.score = Math.min(100, Math.max(0, person.score + (SCORE_EVENTS[eventKey] || 0)));
}

const rankClass = (rank) => `rank-${rank.toLowerCase()}`;
const rankLabel = (rank) => {
  const badges = { A: "🏆 Ranking A", B: "🥈 Ranking B", C: "🥉 Ranking C" };
  return badges[rank];
};

const money = (amount) => `${formatter.format(amount)} COPM`;
const fundedPercent = (loan) => Math.round((loan.funded / loan.amount) * 100);
const nextRankText = (rank, points) => {
  if (rank === "A") return "Ranking maximo alcanzado.";
  const gap = getPointsToNextRank(rank, points);
  const nextRank = rank === "C" ? "B" : "A";
  return `${gap} puntos para Ranking ${nextRank}.`;
};

function renderLoans() {
  const grid = document.querySelector("#loanGrid");
  const visibleLoans = activeRankFilter === "all" ? clients : clients.filter((client) => client.rank === activeRankFilter);

  grid.innerHTML = visibleLoans
    .map((loan) => {
      const index = clients.indexOf(loan);
      const percent = fundedPercent(loan);
      return `
        <article class="loan-card">
          <header>
            <div>
              <h3>${loan.name}</h3>
              <span class="eyebrow">${loan.points} puntos · Trust ${loan.score}/100</span>
            </div>
            <span class="rank-badge ${rankClass(loan.rank)}">${rankLabel(loan.rank)}</span>
          </header>
          <div class="loan-meta">
            <div><span>Monto</span><strong>${money(loan.amount)}</strong></div>
            <div><span>Plazo</span><strong>${loan.term}</strong></div>
            <div><span>Financiado</span><strong>${percent}%</strong></div>
            <div><span>Falta</span><strong>${money(loan.amount - loan.funded)}</strong></div>
          </div>
          <div class="progress large"><span style="width: ${percent}%"></span></div>
          <p>${loan.purpose}</p>
          <div class="card-actions">
            <button class="secondary-action" data-select="${index}" data-view-target="detalle">Ver detalle</button>
            <button class="primary-action" data-select="${index}" data-view-target="invertir">Invertir</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderDetail() {
  const percent = fundedPercent(selectedLoan);
  const remaining = selectedLoan.amount - selectedLoan.funded;
  document.querySelector("#detailName").textContent = selectedLoan.name;
  document.querySelector("#detailRank").textContent = rankLabel(selectedLoan.rank);
  document.querySelector("#detailRank").className = `rank-badge ${rankClass(selectedLoan.rank)}`;
  document.querySelector("#detailAmount").textContent = money(selectedLoan.amount);
  document.querySelector("#detailFunded").textContent = `${percent}%`;
  document.querySelector("#detailTerm").textContent = selectedLoan.term;
  document.querySelector("#detailProgress").style.width = `${percent}%`;
  document.querySelector("#detailPurpose").textContent = selectedLoan.purpose;
  document.querySelector("#detailHistory").textContent = `${selectedLoan.history} ${nextRankText(selectedLoan.rank, selectedLoan.points)}.`;
  document.querySelector("#detailScore").textContent = `${selectedLoan.score}/100`;
  document.querySelector("#investmentForm").style.display = "block";
  document.querySelector("#investmentConfirmation").style.display = "none";
  document.querySelector("#investmentErrors").style.display = "none";
  document.querySelector("#investLoanName").textContent = `${selectedLoan.name} · Faltan ${money(remaining)}`;
  document.querySelector("#investmentAmount").max = remaining;
  document.querySelector("#investmentAmount").value = Math.max(0, remaining);
  document.querySelector("#contributors").innerHTML = selectedLoan.contributors
    .map(([name, amount]) => {
      const lender = lenders.find((item) => item.name === name);
      const badge = lender ? `<span class="rank-badge ${rankClass(lender.rank)}">${rankLabel(lender.rank)}</span>` : "";
      return `
        <div class="contributor">
          <span>${name} ${badge}</span>
          <strong>${money(amount)}</strong>
        </div>
      `;
    })
    .join("");
  updateInvestmentPreview();
}

function renderInvestments() {
  document.querySelector("#investmentRows").innerHTML = investments
    .map(
      ([client, rank, amount, status, projected]) => `
        <tr>
          <td>${client}</td>
          <td><span class="rank-badge ${rankClass(rank)}">${rankLabel(rank)}</span></td>
          <td>${money(amount)}</td>
          <td><span class="status">${status}</span></td>
          <td>${money(projected)}</td>
        </tr>
      `,
    )
    .join("");
}

function renderYields() {
  document.querySelector("#yieldList").innerHTML = yields
    .map(
      ([month, client, amount, points]) => `
        <div class="yield-item">
          <div>
            <strong>${month}</strong>
            <span>${client}</span>
          </div>
          <div>
            <strong>${money(amount)}</strong>
            <span>${points}</span>
          </div>
        </div>
      `,
    )
    .join("");
}

function renderPeopleDirectory(selector, people, type) {
  document.querySelector(selector).innerHTML = people
    .map((person) => {
      const progressTarget = person.rank === "A" ? 100 : person.rank === "B" ? ((person.points - 300) / 500) * 100 : (person.points / 300) * 100;
      const meta =
        type === "lender"
          ? `${money(person.funds)} disponibles · ${person.successfulLoans} prestamos exitosos`
          : `${money(person.amount)} solicitados · ${person.status}`;
      const detail =
        type === "lender"
          ? `Rendimiento acumulado: ${money(person.yield)}`
          : `${person.history} ${nextRankText(person.rank, person.points)}.`;

      return `
        <article class="person-card">
          <div class="person-top">
            <div>
              <h3>${person.name}</h3>
              <span>${meta}</span>
            </div>
            <span class="rank-badge ${rankClass(person.rank)}">${rankLabel(person.rank)}</span>
          </div>
          <div class="score-row">
            <strong>${person.points} pts</strong>
            <span>Trust ${person.score}/100</span>
          </div>
          <div class="progress large"><span style="width: ${Math.min(100, Math.max(0, progressTarget))}%"></span></div>
          <p>${detail}</p>
        </article>
      `;
    })
    .join("");
}

function switchView(viewId) {
  document.querySelectorAll(".view").forEach((view) => {
    view.classList.toggle("is-visible", view.id === viewId);
  });
  document.querySelectorAll(".nav-item").forEach((item) => {
    item.classList.toggle("is-active", item.dataset.view === viewId);
  });
}

function updateInvestmentPreview() {
  const input = document.querySelector("#investmentAmount");
  if (!input) return;
  const amount = Number(input.value || 0);
  const remaining = selectedLoan.amount - selectedLoan.funded;
  const estimatedReturn = Math.round(amount * 0.13);
  const estimatedPoints = 15;
  const concentration = remaining > 0 ? Math.round((amount / remaining) * 100) : 0;
  document.querySelector("#estimatedReturn").textContent = money(estimatedReturn);
  document.querySelector("#estimatedPoints").textContent = `+${estimatedPoints} pts`;
  document.querySelector("#concentrationWarning").style.display = concentration > 70 ? "block" : "none";
}

function validateInvestment(amount) {
  const remaining = selectedLoan.amount - selectedLoan.funded;
  const errors = [];
  if (amount < 50000) errors.push("El monto minimo de inversion es 50.000 COPM.");
  if (amount > remaining) errors.push(`No puedes superar el monto faltante: ${money(remaining)}.`);
  if (currentLender.rank === "C") errors.push("La Modalidad 1 requiere Ranking B o A.");
  return errors;
}

function confirmInvestment() {
  const amount = Number(document.querySelector("#investmentAmount").value || 0);
  const errors = validateInvestment(amount);
  const errorEl = document.querySelector("#investmentErrors");

  if (errors.length > 0) {
    errorEl.innerHTML = errors.map((error) => `<li>${error}</li>`).join("");
    errorEl.style.display = "block";
    return;
  }

  errorEl.style.display = "none";
  selectedLoan.funded += amount;
  selectedLoan.contributors.push([currentLender.name, amount]);
  currentLender.funds -= amount;

  const projected = Math.round(amount * 0.13);
  investments.push([selectedLoan.name, selectedLoan.rank, amount, "Activo", projected]);

  renderLoans();
  renderDetail();
  renderInvestments();
  renderPeopleDirectory("#lenderDirectory", lenders, "lender");
  showInvestmentConfirmation(amount);
}

function showInvestmentConfirmation(amount) {
  const projected = Math.round(amount * 0.13);
  document.querySelector("#investmentForm").style.display = "none";
  const panel = document.querySelector("#investmentConfirmation");
  panel.innerHTML = `
    <div class="confirmation-icon">OK</div>
    <h3>Inversion confirmada</h3>
    <p>Invertiste <strong>${money(amount)}</strong> en la solicitud de ${selectedLoan.name}.</p>
    <div class="investment-preview">
      <div>
        <span>Retorno estimado</span>
        <strong>${money(projected)}</strong>
      </div>
      <div>
        <span>Puntos si se paga</span>
        <strong>+15 pts</strong>
      </div>
    </div>
    <div class="card-actions" style="justify-content:center">
      <button class="primary-action" data-view="inversiones">Ver mis inversiones</button>
      <button class="secondary-action" data-view="marketplace">Volver al marketplace</button>
    </div>
  `;
  panel.style.display = "grid";
}

function goToStep(step) {
  if (step > loanRequestStep) {
    const errors = validateLoanStep(loanRequestStep);
    if (errors.length > 0) {
      const el = document.querySelector("#requestErrors");
      el.innerHTML = errors.map((error) => `<li>${error}</li>`).join("");
      el.style.display = "block";
      return;
    }
  }

  document.querySelector("#requestErrors").style.display = "none";
  if (step === 2) updateAmountHint();
  if (step === 3) updateAmountHint();

  document.querySelectorAll(".request-step").forEach((section) => {
    section.style.display = "none";
  });
  document.querySelector(`#requestStep${step}`).style.display = "block";
  loanRequestStep = step;
}

function validateLoanStep(step) {
  const errors = [];
  if (step === 1) {
    if (!document.querySelector("#reqName").value.trim()) errors.push("Ingresa tu nombre completo.");
    if (!document.querySelector("#reqRank").value) errors.push("Selecciona tu ranking actual.");
  }

  if (step === 2) {
    const amount = Number(document.querySelector("#reqAmount").value);
    const rank = document.querySelector("#reqRank").value;
    const limit = RANK_LIMITS[rank];
    if (!amount || amount < 10000) errors.push("Ingresa un monto valido (minimo 10.000 COPM).");
    if (amount > limit) {
      errors.push(`Tu ranking ${rank} permite solicitar hasta ${money(limit)}. Ingresa un monto menor o sube de ranking.`);
    }
    if (!document.querySelector("#reqTerm").value) errors.push("Selecciona el plazo del prestamo.");
  }

  return errors;
}

function updateAmountHint() {
  const rank = document.querySelector("#reqRank").value;
  const hint = document.querySelector("#reqLimitHint");
  if (rank) {
    hint.textContent = `Tu limite actual (Ranking ${rank}): ${money(RANK_LIMITS[rank])}`;
    hint.style.display = "block";
  }
}

function validatePurpose(text) {
  const lower = text.toLowerCase();
  const hasRejected = REJECTED_KEYWORDS.some((keyword) => lower.includes(keyword));
  const hasProductive = PRODUCTIVE_KEYWORDS.some((keyword) => lower.includes(keyword));
  if (hasRejected) {
    return { valid: false, reason: "El proposito parece ser de consumo personal. Modalidad B es exclusiva para usos productivos." };
  }
  if (!hasProductive) {
    return { valid: false, reason: "Describe el uso productivo con mas detalle: tipo de negocio, herramientas o insumos necesarios." };
  }
  if (text.trim().length < 40) {
    return { valid: false, reason: "La descripcion es muy corta. Agrega mas detalle para que los socios puedan evaluar tu solicitud." };
  }
  return { valid: true };
}

function submitLoanRequest() {
  const stepErrors = validateLoanStep(2);
  const requestErrorEl = document.querySelector("#requestErrors");
  if (stepErrors.length > 0) {
    requestErrorEl.innerHTML = stepErrors.map((error) => `<li>${error}</li>`).join("");
    requestErrorEl.style.display = "block";
    return;
  }
  requestErrorEl.style.display = "none";

  const purpose = document.querySelector("#reqPurpose").value;
  const purpValidation = validatePurpose(purpose);
  const feedbackEl = document.querySelector("#purposeValidation");

  if (!purpValidation.valid) {
    feedbackEl.textContent = purpValidation.reason;
    feedbackEl.className = "purpose-feedback purpose-feedback--error";
    feedbackEl.style.display = "block";
    return;
  }

  feedbackEl.style.display = "none";

  const name = document.querySelector("#reqName").value.trim();
  const rank = document.querySelector("#reqRank").value;
  const amount = Number(document.querySelector("#reqAmount").value);
  const termVal = document.querySelector("#reqTerm").value;

  const newLoan = {
    name,
    rank,
    points: POINT_EVENTS.FIRST_REQUEST,
    score: rank === "A" ? 85 : rank === "B" ? 75 : 60,
    amount,
    funded: 0,
    term: `${termVal} meses`,
    purpose: purpose.trim(),
    history: "Solicitud nueva.",
    status: "Solicitud publicada",
    contributors: [],
  };

  clients.unshift(newLoan);
  selectedLoan = newLoan;

  document.querySelectorAll(".request-step").forEach((section) => {
    section.style.display = "none";
  });
  const conf = document.querySelector("#requestConfirmation");
  conf.style.display = "grid";
  document.querySelector("#confirmationSummary").textContent =
    `"${name}" - ${money(amount)} - ${termVal} meses. Tu solicitud ya esta visible en el marketplace.`;

  renderLoans();
  renderPeopleDirectory("#clientDirectory", clients, "client");
}

function resetLoanRequest() {
  document.querySelector("#reqName").value = "";
  document.querySelector("#reqRank").value = "";
  document.querySelector("#reqAmount").value = "";
  document.querySelector("#reqTerm").value = "";
  document.querySelector("#reqPurpose").value = "";
  document.querySelector("#reqLimitHint").style.display = "none";
  document.querySelector("#purposeValidation").style.display = "none";
  document.querySelector("#requestErrors").style.display = "none";
  document.querySelectorAll(".request-step").forEach((section) => {
    section.style.display = "none";
  });
  document.querySelector("#requestStep1").style.display = "block";
  loanRequestStep = 1;
}

function renderRankingProgress() {
  const lender = currentLender;
  const pointsToNext = getPointsToNextRank(lender.rank, lender.points);
  const progressPct =
    lender.rank === "A"
      ? 100
      : lender.rank === "B"
        ? Math.round(((lender.points - RANK_THRESHOLDS.B) / (RANK_THRESHOLDS.A - RANK_THRESHOLDS.B)) * 100)
        : Math.round((lender.points / RANK_THRESHOLDS.B) * 100);

  document.querySelector("#rankProgressPoints").textContent = lender.points;
  document.querySelector("#rankProgressBar").style.width = `${Math.min(100, Math.max(0, progressPct))}%`;
  document.querySelector("#rankProgressHint").textContent =
    pointsToNext !== null ? `${pointsToNext} puntos para Ranking ${lender.rank === "C" ? "B" : "A"}` : "Has alcanzado el ranking maximo.";
  document.querySelector("#rankTrustScore").style.width = `${lender.score}%`;
  document.querySelector("#rankTrustValue").textContent = `${lender.score}/100`;
}

function setupExchangeConverter() {
  const usdInput = document.querySelector("#usdAmount");
  const rateInput = document.querySelector("#exchangeRate");
  const resultEl = document.querySelector("#copmResult");

  function updateResult() {
    const usd = Number(usdInput.value || 0);
    const rate = Number(rateInput.value || 4000);
    const result = Math.round(usd * rate);
    resultEl.textContent = `${money(result)}`;
  }

  if (usdInput && rateInput && resultEl) {
    usdInput.addEventListener("input", updateResult);
    rateInput.addEventListener("input", updateResult);
    updateResult();
  }
}

document.addEventListener("click", (event) => {
  const nav = event.target.closest("[data-view]");
  if (nav) switchView(nav.dataset.view);

  const jump = event.target.closest("[data-jump]");
  if (jump) switchView(jump.dataset.jump);

  const select = event.target.closest("[data-select]");
  if (select) {
    selectedLoan = clients[Number(select.dataset.select)];
    renderDetail();
    switchView(select.dataset.viewTarget);
  }

  const rankFilter = event.target.closest("[data-rank-filter]");
  if (rankFilter) {
    activeRankFilter = rankFilter.dataset.rankFilter;
    document.querySelectorAll("[data-rank-filter]").forEach((button) => {
      button.classList.toggle("is-selected", button === rankFilter);
    });
    renderLoans();
  }

  const quickAmount = event.target.closest("[data-amount]");
  if (quickAmount) {
    document.querySelector("#investmentAmount").value = quickAmount.dataset.amount;
    updateInvestmentPreview();
  }

  const completeAmount = event.target.closest("[data-complete]");
  if (completeAmount) {
    document.querySelector("#investmentAmount").value = selectedLoan.amount - selectedLoan.funded;
    updateInvestmentPreview();
  }
});

document.querySelector("#investmentAmount").addEventListener("input", updateInvestmentPreview);

renderLoans();
renderDetail();
renderInvestments();
renderYields();
renderPeopleDirectory("#clientDirectory", clients, "client");
renderPeopleDirectory("#lenderDirectory", lenders, "lender");
updateInvestmentPreview();
renderRankingProgress();
setupExchangeConverter();
