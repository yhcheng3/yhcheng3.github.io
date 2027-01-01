/* Interactive Note: Hong Kong, Taiwan, or Mainland China?
   Zero-dependency quiz logic with instant per-item historical explanations. */
(function () {
  "use strict";

  const REGIONS = [
    { id: "hk", label: "Hong Kong" },
    { id: "tw", label: "Taiwan" },
    { id: "cn", label: "Mainland China" }
  ];

  const COMPANIES = [
    {
      id: "china-airlines",
      name: "China Airlines",
      zh: "中華航空",
      answer: "tw",
      hq: "Taiwan (Taoyuan)",
      founded: "Est. 1959",
      layer: "ROC flagship",
      explanation:
        "Taiwan’s flag carrier, founded in Taipei in 1959 by retired Republic of China Air Force officers and backed today by the state-linked China Aviation Development Foundation. Its aircraft originally carried the ROC national flag on the tailfin until diplomatic friction over landing rights prompted a switch to its ink-brush plum blossom livery in 1995."
    },
    {
      id: "shanghai-commercial-bank",
      name: "Shanghai Commercial Bank",
      zh: "上海商業銀行",
      answer: "hk",
      hq: "Hong Kong (Central)",
      founded: "Est. 1950 (1915 root)",
      layer: "1949 Shanghai diaspora",
      explanation:
        "Originally the Hong Kong branch of the Shanghai Commercial & Savings Bank—founded in Shanghai in 1915 by banker K. P. Chen (陳光甫)—it was separately incorporated in Hong Kong in 1950 to ring-fence overseas assets and has operated as a Hong Kong domestic bank ever since. Its parent bank resumed in Taiwan in 1965 and still holds a 57.6% stake, linking both with the mainland’s Bank of Shanghai in a “Three Shanghai Banks” alliance."
    },
    {
      id: "air-china",
      name: "Air China",
      zh: "中國國際航空",
      answer: "cn",
      hq: "Mainland China (Beijing)",
      founded: "Est. 1988",
      layer: "Mainland flagship",
      explanation:
        "The flag carrier of the People’s Republic of China, carved out in 1988 when Beijing broke up the Civil Aviation Administration of China (CAAC) monopoly into separate regional airlines. Air China inherited CAAC’s long-haul international routes, its Beijing base, and its original CA airline code."
    },
    {
      id: "clp",
      name: "China Light and Power (CLP)",
      zh: "中華電力",
      answer: "hk",
      hq: "Hong Kong (Kowloon)",
      founded: "Est. 1901",
      layer: "Colonial-era Hong Kong",
      explanation:
        "Incorporated in Hong Kong in 1901 by trading house Shewan, Tomes & Co. and later stewarded for decades by the Kadoorie family, CLP began with a 75 kW power station in Hung Hom and still supplies Kowloon and the New Territories. The “China” in its name reflected early commercial ambitions extending across the border into Canton (Guangzhou)."
    },
    {
      id: "china-steel",
      name: "China Steel",
      zh: "中國鋼鐵",
      answer: "tw",
      hq: "Taiwan (Kaohsiung)",
      founded: "Est. 1971",
      layer: "ROC industrial flagship",
      explanation:
        "Taiwan’s largest integrated steelmaker, established in Kaohsiung in 1971 as one of the Ten Major Construction Projects (十大建設) to supply domestic shipbuilding, machinery, and infrastructure, with Taiwan’s Ministry of Economic Affairs remaining its largest shareholder. Outsiders routinely mistake its name for a mainland state steel giant."
    },
    {
      id: "china-resources",
      name: "China Resources",
      zh: "華潤集團",
      answer: "cn",
      hq: "Mainland SOE (HQ in Hong Kong)",
      founded: "Est. 1938",
      layer: "PRC central SOE via Hong Kong",
      explanation:
        "A Beijing-owned central state-owned enterprise directly supervised by SASAC, even though its corporate headquarters still sits in Wan Chai, Hong Kong. It originated in Hong Kong in 1938 as Liow & Co. (聯和行) to handle trade and procurement for the Communist movement, adopting the name China Resources Company in 1948."
    },
    {
      id: "china-dyeing-works",
      name: "China Dyeing Works",
      zh: "中國染廠",
      answer: "hk",
      hq: "Hong Kong",
      founded: "Est. 1949",
      layer: "1949 Shanghai diaspora",
      explanation:
        "Founded in Hong Kong in 1949 by industrialist Cha Chi Ming (查濟民), part of the post-war migration of Jiangnan and Shanghai textile entrepreneurs who moved capital and expertise south. From its Tsuen Wan mill—once a dominant exporter of wax-printed cloth to West Africa—the Cha Group later pivoted into Hong Kong property, developing Discovery Bay on Lantau Island."
    },
    {
      id: "bank-of-china",
      name: "Bank of China",
      zh: "中國銀行",
      answer: "cn",
      hq: "Mainland China (Beijing)",
      founded: "Est. 1912",
      layer: "Pre-1949 mainland continuity",
      explanation:
        "Opened in Shanghai in 1912 by the fledgling Republic of China out of the Qing dynasty’s Ta-Ching Government Bank. After 1949 the institution split: the mainland head office became the PRC’s specialised foreign-exchange bank (now one of Beijing’s “Big Four”), while its Taiwan lineage privatised as the International Commercial Bank of China in 1971 and merged into Mega Bank in 2006."
    },
    {
      id: "china-times",
      name: "China Times",
      zh: "中國時報",
      answer: "tw",
      hq: "Taiwan (Taipei)",
      founded: "Est. 1950",
      layer: "ROC media institution",
      explanation:
        "One of Taiwan’s major daily newspapers, founded in Taipei in 1950 by journalist Yu Chi-chung (余紀忠) as Credit News (徵信新聞) before taking the name China Times in 1968. Its title reflects the post-1949 ROC convention of naming Taipei-based national institutions for all of China."
    },
    {
      id: "china-paint",
      name: "China Paint",
      zh: "中華製漆",
      answer: "hk",
      hq: "Hong Kong",
      founded: "Est. 1932",
      layer: "Pre-war Hong Kong industry",
      explanation:
        "Founded on Castle Peak Road in Kowloon in 1932 by Brooklyn-trained chemist Lam Kwan (林堃) and his brother Lam On (林安), building household Hong Kong coatings brands such as Flower (菊花牌) and Giraffe (長頸鹿牌). Today its paint business is listed in Hong Kong as CPM Group under stock code 1932—a nod to its founding year."
    },
    {
      id: "china-merchants-bank",
      name: "China Merchants Bank",
      zh: "招商銀行",
      answer: "cn",
      hq: "Mainland China (Shenzhen)",
      founded: "Est. 1987",
      layer: "Reform-era mainland enterprise",
      explanation:
        "Launched in 1987 in Shenzhen’s Shekou Industrial Zone as the PRC’s first joint-stock commercial bank wholly owned by corporate entities. Its founding parent—China Merchants Group (招商局集團), established in Shanghai in 1872 under Li Hongzhang—is itself a Beijing-supervised central SOE that keeps its corporate headquarters in Hong Kong."
    },
    {
      id: "china-motor-corporation",
      name: "China Motor Corporation",
      zh: "中華汽車",
      answer: "tw",
      hq: "Taiwan (Taipei)",
      founded: "Est. 1969",
      layer: "1949 Shanghai diaspora in Taiwan",
      explanation:
        "Founded in 1969 by Yen Tjing-ling (嚴慶齡)—a Shanghainese textile and engineering industrialist who relocated to Taiwan and founded Yulon Motor—to manufacture commercial vehicles in partnership with Mitsubishi. Not to be confused with Hong Kong’s historic China Motor Bus, which shares the exact same Chinese short name (中華汽車)."
    }
  ];

  const root = document.getElementById("company-quiz");
  if (!root) return;

  const listEl = root.querySelector(".quiz-list");
  const answeredEl = root.querySelector("[data-quiz-answered]");
  const scoreEl = root.querySelector("[data-quiz-score]");
  const summaryEl = root.querySelector(".quiz-summary");
  const summaryScoreEl = root.querySelector("[data-summary-score]");
  const summaryNoteEl = root.querySelector("[data-summary-note]");
  const breakdownEl = root.querySelector(".quiz-breakdown");
  const revealAllBtn = root.querySelector("[data-action='reveal-all']");
  const resetBtn = root.querySelector("[data-action='reset']");
  const retryShuffleBtn = root.querySelector("[data-action='retry-shuffle']");
  const taxonomyDetails = document.getElementById("historical-layers");

  let order = COMPANIES.map((_, i) => i);
  let state = new Map(); // company.id -> { picked: string|null, revealedOnly: boolean }

  function regionLabel(id) {
    const match = REGIONS.find((r) => r.id === id);
    return match ? match.label : id;
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function renderAll() {
    listEl.innerHTML = "";
    const total = order.length;

    order.forEach((companyIdx, displayIdx) => {
      const item = COMPANIES[companyIdx];
      const entry = state.get(item.id) || null;
      const isDone = entry !== null;
      const isCorrect = isDone && entry.picked === item.answer;
      const isWrong = isDone && entry.picked !== null && entry.picked !== item.answer;

      const card = document.createElement("section");
      card.className = "quiz-card";
      if (isCorrect) card.classList.add("is-correct");
      if (isWrong) card.classList.add("is-wrong");
      card.setAttribute("aria-labelledby", "q-title-" + item.id);

      const head = document.createElement("div");
      head.className = "quiz-card-head";

      const title = document.createElement("h2");
      title.id = "q-title-" + item.id;
      title.className = "quiz-company-title";
      title.textContent = item.name;

      const zh = document.createElement("span");
      zh.className = "quiz-company-zh";
      zh.setAttribute("lang", "zh-Hant");
      zh.textContent = item.zh;
      title.appendChild(zh);

      const idxLabel = document.createElement("span");
      idxLabel.className = "quiz-index";
      idxLabel.textContent =
        String(displayIdx + 1).padStart(2, "0") + " / " + String(total).padStart(2, "0");

      head.appendChild(title);
      head.appendChild(idxLabel);
      card.appendChild(head);

      const optionsWrap = document.createElement("div");
      optionsWrap.className = "quiz-options";
      optionsWrap.setAttribute("role", "group");
      optionsWrap.setAttribute("aria-label", "Jurisdiction choices for " + item.name);

      REGIONS.forEach((region) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quiz-opt";
        btn.textContent = region.label;
        btn.disabled = isDone;

        if (isDone) {
          if (region.id === item.answer) {
            btn.classList.add("is-right");
          } else if (entry.picked === region.id) {
            btn.classList.add("is-picked-wrong");
          } else {
            btn.classList.add("is-dimmed");
          }
          btn.setAttribute("aria-pressed", entry.picked === region.id ? "true" : "false");
        } else {
          btn.setAttribute("aria-pressed", "false");
          btn.addEventListener("click", () => {
            state.set(item.id, { picked: region.id, revealedOnly: false });
            updateCard(card, item, displayIdx);
            updateTotals();
          });
        }

        optionsWrap.appendChild(btn);
      });

      card.appendChild(optionsWrap);

      const reveal = document.createElement("div");
      reveal.className = "quiz-reveal";
      reveal.hidden = !isDone;
      if (isDone) {
        populateReveal(reveal, item, entry);
      }
      card.appendChild(reveal);

      listEl.appendChild(card);
    });

    updateTotals();
  }

  function populateReveal(revealEl, item, entry) {
    revealEl.innerHTML = "";

    const meta = document.createElement("div");
    meta.className = "quiz-reveal-meta";

    const verdict = document.createElement("span");
    verdict.className = "quiz-verdict";
    if (entry.revealedOnly) {
      verdict.classList.add("verdict-revealed");
      verdict.textContent = regionLabel(item.answer);
    } else if (entry.picked === item.answer) {
      verdict.classList.add("verdict-correct");
      verdict.textContent = "Correct";
    } else {
      verdict.classList.add("verdict-wrong");
      verdict.textContent = "Actually " + regionLabel(item.answer);
    }

    const hqFact = document.createElement("span");
    hqFact.className = "quiz-hq-fact";
    hqFact.textContent = item.hq + " · " + item.founded;

    const layerTag = document.createElement("span");
    layerTag.className = "quiz-layer-tag";
    layerTag.textContent = "— " + item.layer;

    meta.appendChild(verdict);
    meta.appendChild(hqFact);
    meta.appendChild(layerTag);

    const p = document.createElement("p");
    p.textContent = item.explanation;

    revealEl.appendChild(meta);
    revealEl.appendChild(p);
  }

  function updateCard(card, item) {
    const entry = state.get(item.id);
    if (!entry) return;

    const isCorrect = entry.picked === item.answer;
    const isWrong = entry.picked !== null && entry.picked !== item.answer;
    card.classList.toggle("is-correct", isCorrect);
    card.classList.toggle("is-wrong", isWrong);

    const buttons = card.querySelectorAll(".quiz-opt");
    buttons.forEach((btn, idx) => {
      const region = REGIONS[idx];
      btn.disabled = true;
      btn.classList.remove("is-right", "is-picked-wrong", "is-dimmed");
      if (region.id === item.answer) {
        btn.classList.add("is-right");
      } else if (entry.picked === region.id) {
        btn.classList.add("is-picked-wrong");
      } else {
        btn.classList.add("is-dimmed");
      }
      btn.setAttribute("aria-pressed", entry.picked === region.id ? "true" : "false");
    });

    const reveal = card.querySelector(".quiz-reveal");
    populateReveal(reveal, item, entry);
    reveal.hidden = false;
  }

  function summaryComment(score, attempted) {
    if (attempted === 0) {
      return "All twelve explanations are unlocked above. Reset whenever you’d like to test yourself from scratch.";
    }
    const ratio = score / attempted;
    if (score === attempted && attempted === COMPANIES.length) {
      return "A clean sweep—you navigated pre-war Hong Kong manufacturers, 1949 Shanghai émigrés, ROC flagships, and mainland central SOEs without a single misstep.";
    }
    if (ratio >= 0.75) {
      return "Sharp corporate geography—only the nastier cross-border curveballs (like Beijing SOEs headquartered in Hong Kong or lookalike “China” names) can trip you up.";
    }
    if (ratio >= 0.5) {
      return "Solid score. Half the fun of Greater China corporate names is how stubbornly a company’s label outlives the geopolitical map that created it.";
    }
    return "Consider it a tour of 20th-century Greater China history: corporate names rarely track today’s borders as neatly as one expects.";
  }

  function updateTotals() {
    const total = COMPANIES.length;
    let doneCount = 0;
    let attemptedCount = 0;
    let correctCount = 0;

    const perRegion = {
      hk: { correct: 0, total: 0 },
      tw: { correct: 0, total: 0 },
      cn: { correct: 0, total: 0 }
    };

    COMPANIES.forEach((item) => {
      perRegion[item.answer].total += 1;
      const entry = state.get(item.id);
      if (entry) {
        doneCount += 1;
        if (!entry.revealedOnly) {
          attemptedCount += 1;
          if (entry.picked === item.answer) {
            correctCount += 1;
            perRegion[item.answer].correct += 1;
          }
        }
      }
    });

    answeredEl.textContent = doneCount + " / " + total;
    scoreEl.textContent = correctCount + " / " + attemptedCount;

    if (revealAllBtn) {
      revealAllBtn.disabled = doneCount === total;
    }

    if (doneCount === total) {
      summaryEl.hidden = false;
      if (attemptedCount === total) {
        summaryScoreEl.textContent = correctCount + " out of " + total + " correct";
      } else if (attemptedCount > 0) {
        summaryScoreEl.textContent =
          correctCount +
          " of " +
          attemptedCount +
          " guessed correctly (" +
          (total - attemptedCount) +
          " revealed)";
      } else {
        summaryScoreEl.textContent = "All " + total + " answers revealed";
      }
      summaryNoteEl.textContent = summaryComment(correctCount, attemptedCount);

      breakdownEl.innerHTML = "";
      REGIONS.forEach((region) => {
        const cell = document.createElement("div");
        cell.className = "quiz-breakdown-cell";
        const label = document.createElement("span");
        label.textContent = region.label;
        const val = document.createElement("strong");
        val.textContent =
          perRegion[region.id].correct + " / " + perRegion[region.id].total;
        cell.appendChild(label);
        cell.appendChild(val);
        breakdownEl.appendChild(cell);
      });

      if (taxonomyDetails && !taxonomyDetails.open) {
        taxonomyDetails.open = true;
      }
    } else {
      summaryEl.hidden = true;
    }
  }

  if (revealAllBtn) {
    revealAllBtn.addEventListener("click", () => {
      COMPANIES.forEach((item) => {
        if (!state.has(item.id)) {
          state.set(item.id, { picked: null, revealedOnly: true });
        }
      });
      renderAll();
    });
  }

  function resetQuiz(shouldShuffle) {
    state.clear();
    order = shouldShuffle
      ? shuffleArray(COMPANIES.map((_, i) => i))
      : COMPANIES.map((_, i) => i);
    if (taxonomyDetails) {
      taxonomyDetails.open = false;
    }
    renderAll();
    root.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => resetQuiz(false));
  }

  if (retryShuffleBtn) {
    retryShuffleBtn.addEventListener("click", () => resetQuiz(true));
  }

  renderAll();
})();
