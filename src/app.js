const course = {
  title: "생성형 AI를 활용한 패션 룩북 포트폴리오 제작",
  totalTime: "총 7시간",
  tools: ["ChatGPT", "Gemini", "Google Mixboard"],
  finalOutput: "패션 룩북 포트폴리오 1종"
};

const lessons = [
  {
    id: 1,
    duration: "1시간",
    topic: "패션 콘셉트 기획과 무드보드 만들기",
    brief: "콘셉트 시트, 무드보드, 키워드 3~5개",
    content: "룩북 포트폴리오 방향 설정, 브랜드·시즌·타깃 무드 정리, 레퍼런스 분석, 핵심 키워드 도출",
    activity: "개인 콘셉트 선정, 무드보드 제작, 키워드 정리",
    output: "콘셉트 시트 1개, 무드보드 1개, 키워드 3~5개"
  },
  {
    id: 2,
    duration: "1시간",
    topic: "생성형 AI 프롬프트 설계와 패션 이미지 생성 기초",
    brief: "기본 3종, 수정 3종, 결과 비교",
    content: "프롬프트 구조 이해, 의상·소재·실루엣·컬러·배경·조명 표현법, 툴별 출력 차이 이해",
    activity: "기본 프롬프트 작성, 수정 실습, 결과 비교",
    output: "기본 프롬프트 3종, 수정 프롬프트 3종"
  },
  {
    id: 3,
    duration: "2시간",
    topic: "다양한 패션 스타일 이미지 생성 실습",
    brief: "5개 스타일 이미지 세트, 비교표",
    content: "동일 콘셉트의 스타일 변주, 에디토리얼·런웨이·스트리트·캠페인·룩북형 이미지 생성",
    activity: "스타일별 이미지 생성, 컬러·소재·배경 변형, 베스트 컷 선별",
    output: "스타일별 이미지 세트, 비교 결과 정리표"
  },
  {
    id: 4,
    duration: "1시간",
    topic: "룩 시리즈 구성과 이미지 선별",
    brief: "최종 이미지 8~12장, 순서안",
    content: "이미지 평가 기준, 룩북용 시퀀스 구성, 메인 룩·서브 룩·디테일 컷 배열",
    activity: "최종 이미지 선별, 순서 배치, 페이지 초안 구성",
    output: "최종 선정 이미지 8~12장, 룩북 순서안"
  },
  {
    id: 5,
    duration: "1시간",
    topic: "패션 룩북 포트폴리오 편집과 완성",
    brief: "표지, 콘셉트, 룩 전개, 최종 편집",
    content: "표지·콘셉트 페이지·룩 전개 페이지 구성, 포트폴리오용 짧은 설명문 작성, 최종 편집",
    activity: "표지 제작, 페이지 편집, 최종 점검",
    output: "최종 패션 룩북 포트폴리오 1종"
  },
  {
    id: 6,
    duration: "1시간",
    topic: "최종 발표와 피드백",
    brief: "발표 스크립트, 보완 체크리스트",
    content: "완성본 공유, 포트폴리오 설명 방식 정리, 취업용 발표 포인트 점검",
    activity: "1인 발표, 상호 피드백, 수정 포인트 정리",
    output: "발표용 요약 스크립트, 보완 체크리스트"
  }
];

const palettes = [
  { name: "Quiet City", colors: ["#2d3436", "#d8d0c6", "#f5f0e8", "#8a9a84", "#b8563f"] },
  { name: "Digital Bloom", colors: ["#191919", "#4bb7a5", "#f06449", "#f7d44c", "#f2f2ef"] },
  { name: "Soft Utility", colors: ["#3f4d39", "#b9a06a", "#ece3d3", "#6d757b", "#7f463b"] },
  { name: "Gallery Night", colors: ["#16151a", "#f5f1e8", "#8f3159", "#c59d3e", "#3f7c75"] }
];

const keywordOptions = ["미니멀", "레이어드", "테크웨어", "젠더리스", "빈티지", "에디토리얼", "스트리트", "러그주얼리", "지속가능", "아방가르드", "차분한", "선명한"];
const materialOptions = ["울", "데님", "나일론", "실크", "스웨이드", "니트", "레더", "오간자"];
const toolOptions = ["ChatGPT", "Gemini", "Google Mixboard"];

const looks = [
  { id: "look01", name: "Editorial Coat", model: "East Asian woman, late 20s", style: "에디토리얼", src: "./public/images/look-01-east-asian-woman.png" },
  { id: "look02", name: "Runway Tailoring", model: "Black man, early 40s", style: "런웨이", src: "./public/images/look-02-black-man.png" },
  { id: "look03", name: "Street Layering", model: "Latina nonbinary adult, early 30s", style: "스트리트", src: "./public/images/look-03-latina-nonbinary.png" },
  { id: "look04", name: "Campaign Draping", model: "South Asian woman, early 60s", style: "캠페인", src: "./public/images/look-04-south-asian-woman.png" },
  { id: "look05", name: "Relaxed Luxury", model: "Middle Eastern man, early 50s", style: "룩북형", src: "./public/images/look-05-middle-eastern-man.png" },
  { id: "look06", name: "Minimal Trench", model: "White woman, mid 30s", style: "룩북형", src: "./public/images/look-06-minimal-trench.png" },
  { id: "look07", name: "Street Tailoring", model: "Indigenous North American adult, late 20s", style: "스트리트", src: "./public/images/look-07-street-tailoring.png" },
  { id: "look08", name: "Campaign Teal", model: "East African woman, early 50s", style: "캠페인", src: "./public/images/look-08-campaign-teal.png" },
  { id: "look09", name: "Runway Tech", model: "East Asian man, early 20s", style: "런웨이", src: "./public/images/look-09-runway-tech.png" },
  { id: "look10", name: "Cobalt Streetwear", model: "Black woman, late 20s", style: "스트리트", src: "./public/images/look-10-cobalt-streetwear.png" },
  { id: "look11", name: "Avant Layers", model: "Southeast Asian nonbinary adult, late 30s", style: "에디토리얼", src: "./public/images/look-11-avant-layers.png" },
  { id: "look12", name: "Plum Coat", model: "Middle Eastern woman, early 40s", style: "룩북형", src: "./public/images/look-12-plum-coat.png" },
  { id: "look13", name: "Relaxed Cardigan", model: "Latino man, early 60s", style: "캠페인", src: "./public/images/look-13-relaxed-cardigan.png" }
];

const styleRecipes = [
  { name: "에디토리얼", variation: "과감한 포즈, 정교한 조명, 소재 질감 강조", metric: "분위기와 콘셉트 전달력" },
  { name: "런웨이", variation: "전신 실루엣, 워킹 동선, 구조적인 재단 강조", metric: "의상 비율과 실루엣 명료도" },
  { name: "스트리트", variation: "도시적 배경, 현실적인 착장 조합, 움직임 강조", metric: "착용 가능성과 스타일링 완성도" },
  { name: "캠페인", variation: "대표 컷 중심 구도, 브랜드 메시지, 시선 집중도 강조", metric: "포트폴리오 대표 이미지 적합도" },
  { name: "룩북형", variation: "의상 정보가 잘 보이는 정면 중심 구성", metric: "페이지 편집과 설명문 연결성" }
];

const roleLabels = {
  main: "메인 룩",
  sub: "서브 룩",
  detail: "디테일 컷"
};

const state = {
  lesson: 1,
  concept: {
    brand: "Urban Quiet",
    season: "2026 F/W",
    target: "도시형 20~30대 취업 포트폴리오",
    mood: "차분하지만 선명한 도시형 에디토리얼",
    reference: "현대적인 도시 생활, 절제된 레이어드, 소재 대비가 드러나는 룩북 레퍼런스 분석",
    mixboard: "Google Mixboard에서 컬러, 소재, 포즈, 배경 이미지를 모아 무드보드 1개 구성",
    keywords: ["미니멀", "레이어드", "에디토리얼"],
    palette: palettes[0],
    materials: ["울", "니트"]
  },
  prompt: {
    model: "East Asian woman, late 20s",
    garment: "structured long coat with tonal knitwear",
    material: "wool, knit, brushed cotton",
    silhouette: "relaxed layered silhouette",
    color: "charcoal, warm ivory, muted moss",
    background: "minimal neutral studio",
    lighting: "soft directional light",
    selectedTool: "ChatGPT"
  },
  promptNotes: [
    "의상 요소가 구체적으로 보이는지 확인",
    "소재와 실루엣 표현을 한 번씩 수정",
    "ChatGPT와 Gemini의 문장 차이를 비교"
  ],
  roles: {
    look01: "main",
    look02: "sub",
    look03: "detail",
    look04: "sub",
    look05: "detail",
    look06: "main",
    look07: "sub",
    look08: "detail",
    look09: "",
    look10: "",
    look11: "",
    look12: "",
    look13: ""
  },
  sequence: ["look01", "look06", "look02", "look03", "look04", "look05", "look07", "look08"],
  bestCuts: ["look01", "look06", "look02", "look03", "look04"],
  portfolio: {
    title: "Urban Quiet Lookbook Portfolio",
    description: "도시 생활의 절제된 레이어드와 선명한 소재 대비를 중심으로 구성한 AI 패션 룩북 포트폴리오.",
    coverCopy: "생성형 AI를 활용한 패션 이미지 실험과 룩북 편집 결과",
    template: "표지 1장 + 콘셉트 1장 + 룩 전개 8장 + 발표 요약 1장",
    checklist: ["cover", "concept", "prompt", "sequence", "caption"]
  },
  presentation: {
    script: "이 룩북은 Urban Quiet이라는 콘셉트 아래, 차분한 도시 생활과 레이어드 실루엣을 중심으로 구성했습니다. ChatGPT와 Gemini로 프롬프트를 다듬고, Google Mixboard로 무드보드를 정리한 뒤 스타일별 이미지를 비교해 최종 시퀀스를 만들었습니다.",
    feedback: "메인 룩의 강점은 유지하되, 디테일 컷 설명을 더 구체화한다.",
    revisions: ["표지 문구 점검", "상세 컷 설명 보완", "발표 시간 1분 내로 정리"]
  }
};

const $ = (selector) => document.querySelector(selector);

function renderNav() {
  $("#progressText").textContent = `${state.lesson} / ${lessons.length}`;
  $("#lessonNav").innerHTML = lessons.map((lesson) => `
    <button class="lesson-tab" type="button" data-lesson="${lesson.id}" aria-current="${lesson.id === state.lesson}">
      <span class="lesson-number">${lesson.id}</span>
      <span><strong>${lesson.topic}</strong><span>${lesson.duration} · ${lesson.brief}</span></span>
    </button>
  `).join("");

  document.querySelectorAll("[data-lesson]").forEach((button) => {
    button.addEventListener("click", () => {
      state.lesson = Number(button.dataset.lesson);
      render();
    });
  });
}

function renderLesson() {
  const lesson = lessons[state.lesson - 1];
  $("#lessonMeta").textContent = `${state.lesson}차시 · ${lesson.duration}`;
  $("#lessonTitle").textContent = lesson.topic;

  const renderers = {
    1: renderConceptLesson,
    2: renderPromptLesson,
    3: renderVariationLesson,
    4: renderCurationLesson,
    5: renderPortfolioLesson,
    6: renderPresentationLesson
  };

  $("#lessonContent").innerHTML = `
    ${renderLessonBrief(lesson)}
    ${renderers[state.lesson]()}
  `;
  bindLessonEvents();
}

function renderLessonBrief(lesson) {
  return `
    <section class="curriculum-card">
      <div><strong>주요 내용</strong><p>${lesson.content}</p></div>
      <div><strong>활동</strong><p>${lesson.activity}</p></div>
      <div><strong>산출물</strong><p>${lesson.output}</p></div>
    </section>
  `;
}

function renderConceptLesson() {
  return `
    <div class="form-grid">
      ${field("브랜드/프로젝트명", "brand", state.concept.brand)}
      ${field("시즌", "season", state.concept.season)}
      ${field("타깃", "target", state.concept.target)}
      <div class="field">
        <label>컬러 팔레트</label>
        <div class="palette-grid">
          ${palettes.map((palette) => `
            <button class="palette-button ${palette.name === state.concept.palette.name ? "active" : ""}" type="button" data-palette="${palette.name}" title="${palette.name}">
              ${palette.colors.slice(0, 3).map((color) => `<span style="background:${color}"></span>`).join("")}
            </button>
          `).join("")}
        </div>
      </div>
      ${textArea("무드 설명", "mood", state.concept.mood)}
      ${textArea("레퍼런스 분석", "reference", state.concept.reference)}
      ${textArea("Google Mixboard 무드보드 메모", "mixboard", state.concept.mixboard)}
      <div class="tool-section">
        <span class="label">키워드 3~5개</span>
        <div class="chip-grid">${keywordOptions.map((keyword) => chip("keyword", keyword, state.concept.keywords.includes(keyword))).join("")}</div>
      </div>
      <div class="tool-section">
        <span class="label">소재</span>
        <div class="material-grid">${materialOptions.map((material) => chip("material", material, state.concept.materials.includes(material))).join("")}</div>
      </div>
    </div>
  `;
}

function renderPromptLesson() {
  return `
    <div class="form-grid">
      ${selectField("주요 도구", "selectedTool", state.prompt.selectedTool, toolOptions)}
      ${selectField("모델", "model", state.prompt.model, ["East Asian woman, late 20s", "Black man, early 40s", "Latina nonbinary adult, early 30s", "South Asian woman, early 60s", "Middle Eastern man, early 50s"])}
      ${selectField("의상", "garment", state.prompt.garment, ["structured long coat with tonal knitwear", "tailored monochrome jacket and fluid trousers", "oversized cropped jacket with layered separates", "long draped coat with refined tunic layer", "soft suede overshirt with knit polo"])}
      ${selectField("소재", "material", state.prompt.material, ["wool, knit, brushed cotton", "technical nylon, leather, matte suiting", "denim, mesh, ribbed knit", "silk blend, woven jacquard, fluid viscose", "suede, fine knit, lightweight cotton"])}
      ${selectField("실루엣", "silhouette", state.prompt.silhouette, ["relaxed layered silhouette", "sharp elongated silhouette", "voluminous streetwear silhouette", "fluid draped silhouette", "soft tailored resort silhouette"])}
      ${selectField("컬러", "color", state.prompt.color, ["charcoal, warm ivory, muted moss", "black, steel gray, deep teal", "tomato red, chalk white, washed denim", "terracotta, cream, burnished gold", "sand, espresso, cool gray"])}
      ${selectField("배경", "background", state.prompt.background, ["minimal neutral studio", "clean runway with a plain backdrop", "subtle urban studio floor", "warm campaign studio", "cool-gray lookbook studio"])}
      ${selectField("조명", "lighting", state.prompt.lighting, ["soft directional light", "crisp runway lighting", "natural daylight-style lighting", "warm diffused campaign light", "balanced studio lighting"])}
      <div class="tool-section">
        <div class="section-title">
          <span class="label">기본 프롬프트 3종</span>
          <button id="copyPrompt" type="button">대표 프롬프트 복사</button>
        </div>
        <div class="prompt-grid">${buildPromptSet("basic").map(promptCard).join("")}</div>
      </div>
      <div class="tool-section">
        <span class="label">수정 프롬프트 3종</span>
        <div class="prompt-grid">${buildPromptSet("revised").map(promptCard).join("")}</div>
      </div>
      <div class="tool-section">
        <span class="label">결과 비교 메모</span>
        <div class="comparison-list">${state.promptNotes.map((note, index) => `<input data-note="${index}" value="${note}" />`).join("")}</div>
      </div>
    </div>
  `;
}

function renderVariationLesson() {
  return `
    <div class="tool-section">
      <span class="label">5개 스타일별 이미지 생성 세트</span>
      <div class="style-grid">
        ${styleRecipes.map((style) => {
          const styleLooks = looks.filter((look) => look.style === style.name).slice(0, 3);
          return `
            <article class="style-card">
              <h3>${style.name}</h3>
              <p>${style.variation}</p>
              <div class="mini-look-row">${styleLooks.map((look) => `<img src="${look.src}" alt="${look.name}" />`).join("")}</div>
              <div class="prompt-box">${buildPrompt(style.variation)}</div>
            </article>
          `;
        }).join("")}
      </div>
    </div>
    <div class="tool-section">
      <span class="label">비교 결과 정리표</span>
      <table class="style-table">
        <tbody>${styleRecipes.map((style) => `
          <tr><th>${style.name}</th><td><strong>비교 기준:</strong> ${style.metric}<br /><strong>수정 방향:</strong> 컬러·소재·배경 중 하나를 바꿔 베스트 컷을 다시 비교한다.</td></tr>
        `).join("")}</tbody>
      </table>
    </div>
  `;
}

function renderCurationLesson() {
  const selectedCount = state.sequence.length;
  const valid = selectedCount >= 8 && selectedCount <= 12;
  return `
    <div class="output-meter ${valid ? "ok" : "warn"}">
      최종 선정 이미지 ${selectedCount}장 · 목표 8~12장
    </div>
    <div class="tool-section">
      <span class="label">샘플 이미지 역할 분류</span>
      <div class="gallery-grid">${looks.map(lookCard).join("")}</div>
    </div>
    <div class="tool-section">
      <span class="label">룩북 순서안</span>
      <div class="sequence-list">${state.sequence.map((id, index) => sequenceItem(id, index)).join("")}</div>
    </div>
  `;
}

function renderPortfolioLesson() {
  return `
    <div class="form-grid">
      <div class="field"><label for="portfolioTitle">표지 제목</label><input id="portfolioTitle" data-portfolio="title" value="${state.portfolio.title}" /></div>
      <div class="field">
        <label for="template">페이지 구성</label>
        <select id="template" data-portfolio="template">
          ${["표지 1장 + 콘셉트 1장 + 룩 전개 8장 + 발표 요약 1장", "표지 1장 + 콘셉트 1장 + 룩 전개 10장", "표지 1장 + 콘셉트 1장 + 디테일 컷 2장 + 룩 전개 8장"].map((option) => `<option value="${option}" ${option === state.portfolio.template ? "selected" : ""}>${option}</option>`).join("")}
        </select>
      </div>
      ${textArea("표지/콘셉트 페이지 문구", "coverCopy", state.portfolio.coverCopy, "portfolio")}
      ${textArea("포트폴리오용 짧은 설명문", "description", state.portfolio.description, "portfolio")}
      <div class="tool-section">
        <span class="label">최종 점검 체크리스트</span>
        <div class="checklist">
          ${[
            ["cover", "표지와 콘셉트 페이지 완성"],
            ["concept", "키워드 3~5개와 무드보드 연결"],
            ["prompt", "기본 3종과 수정 3종 프롬프트 정리"],
            ["sequence", "최종 이미지 8~12장 순서 배치"],
            ["caption", "룩 전개 페이지 설명문 작성"],
            ["export", "출력 또는 제출 파일 준비"]
          ].map(([id, text]) => `<label><input type="checkbox" data-check="${id}" ${state.portfolio.checklist.includes(id) ? "checked" : ""} />${text}</label>`).join("")}
        </div>
      </div>
    </div>
  `;
}

function renderPresentationLesson() {
  return `
    <div class="form-grid">
      ${textArea("발표용 요약 스크립트", "script", state.presentation.script, "presentation")}
      ${textArea("상호 피드백 정리", "feedback", state.presentation.feedback, "presentation")}
      <div class="tool-section">
        <span class="label">보완 체크리스트</span>
        <div class="comparison-list">
          ${state.presentation.revisions.map((item, index) => `<input data-revision="${index}" value="${item}" />`).join("")}
        </div>
      </div>
      <div class="tool-section">
        <span class="label">발표 포인트</span>
        <table class="check-table">
          <tbody>
            <tr><th>콘셉트</th><td>브랜드·시즌·타깃·키워드가 한 문장으로 설명되는지 확인한다.</td></tr>
            <tr><th>제작 과정</th><td>ChatGPT, Gemini, Google Mixboard를 어디에 썼는지 말한다.</td></tr>
            <tr><th>취업 연결</th><td>포트폴리오에서 보여주고 싶은 역량을 짧게 정리한다.</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function field(label, key, value) {
  return `<div class="field"><label for="${key}">${label}</label><input id="${key}" data-concept="${key}" value="${value}" /></div>`;
}

function textArea(label, key, value, group = "concept") {
  return `<div class="full-field"><label for="${key}">${label}</label><textarea id="${key}" data-${group}="${key}">${value}</textarea></div>`;
}

function selectField(label, key, selected, options) {
  return `
    <div class="field">
      <label for="${key}">${label}</label>
      <select id="${key}" data-prompt="${key}">
        ${options.map((option) => `<option value="${option}" ${option === selected ? "selected" : ""}>${option}</option>`).join("")}
      </select>
    </div>
  `;
}

function chip(type, value, active) {
  return `<button class="${type === "keyword" ? "chip" : "material-chip"} ${active ? "active" : ""}" type="button" data-${type}="${value}">${value}</button>`;
}

function promptCard(prompt, index) {
  return `<article class="prompt-card"><strong>${index + 1}</strong><p>${prompt}</p></article>`;
}

function lookCard(look) {
  return `
    <article class="look-card">
      <img src="${look.src}" alt="${look.name}" />
      <div class="look-card-body">
        <h4>${look.name}</h4>
        <p>${look.style} · ${look.model}</p>
        <select data-role="${look.id}" aria-label="${look.name} 역할 선택">
          <option value="" ${state.roles[look.id] === "" ? "selected" : ""}>미선택</option>
          <option value="main" ${state.roles[look.id] === "main" ? "selected" : ""}>메인 룩</option>
          <option value="sub" ${state.roles[look.id] === "sub" ? "selected" : ""}>서브 룩</option>
          <option value="detail" ${state.roles[look.id] === "detail" ? "selected" : ""}>디테일 컷</option>
        </select>
      </div>
    </article>
  `;
}

function sequenceItem(id, index) {
  const look = looks.find((item) => item.id === id);
  return `
    <div class="sequence-item">
      <img src="${look.src}" alt="${look.name}" />
      <div><strong>${index + 1}. ${look.name}</strong><br /><span>${roleLabels[state.roles[id]] || "미선택"} · ${look.style}</span></div>
      <div class="move-buttons">
        <button type="button" data-move-up="${id}" title="위로" aria-label="위로">↑</button>
        <button type="button" data-move-down="${id}" title="아래로" aria-label="아래로">↓</button>
      </div>
    </div>
  `;
}

function bindLessonEvents() {
  document.querySelectorAll("[data-concept]").forEach((input) => {
    input.addEventListener("input", () => {
      state.concept[input.dataset.concept] = input.value;
      markSaved();
      updatePreview();
    });
  });

  document.querySelectorAll("[data-prompt]").forEach((select) => {
    select.addEventListener("change", () => {
      state.prompt[select.dataset.prompt] = select.value;
      markSaved();
      render();
    });
  });

  document.querySelectorAll("[data-keyword]").forEach((button) => {
    button.addEventListener("click", () => {
      toggleLimited(state.concept.keywords, button.dataset.keyword, 5);
      markSaved();
      render();
    });
  });

  document.querySelectorAll("[data-material]").forEach((button) => {
    button.addEventListener("click", () => {
      toggleLimited(state.concept.materials, button.dataset.material, 6);
      markSaved();
      render();
    });
  });

  document.querySelectorAll("[data-palette]").forEach((button) => {
    button.addEventListener("click", () => {
      state.concept.palette = palettes.find((palette) => palette.name === button.dataset.palette);
      markSaved();
      render();
    });
  });

  document.querySelectorAll("[data-note]").forEach((input) => {
    input.addEventListener("input", () => {
      state.promptNotes[Number(input.dataset.note)] = input.value;
      markSaved();
      updatePreview();
    });
  });

  document.querySelectorAll("[data-role]").forEach((select) => {
    select.addEventListener("change", () => {
      const id = select.dataset.role;
      state.roles[id] = select.value;
      if (select.value && !state.sequence.includes(id)) state.sequence.push(id);
      if (!select.value) state.sequence = state.sequence.filter((item) => item !== id);
      markSaved();
      render();
    });
  });

  document.querySelectorAll("[data-move-up]").forEach((button) => button.addEventListener("click", () => moveSequence(button.dataset.moveUp, -1)));
  document.querySelectorAll("[data-move-down]").forEach((button) => button.addEventListener("click", () => moveSequence(button.dataset.moveDown, 1)));

  document.querySelectorAll("[data-portfolio]").forEach((input) => {
    input.addEventListener("input", () => {
      state.portfolio[input.dataset.portfolio] = input.value;
      markSaved();
      updatePreview();
    });
  });

  document.querySelectorAll("[data-presentation]").forEach((input) => {
    input.addEventListener("input", () => {
      state.presentation[input.dataset.presentation] = input.value;
      markSaved();
      updatePreview();
    });
  });

  document.querySelectorAll("[data-revision]").forEach((input) => {
    input.addEventListener("input", () => {
      state.presentation.revisions[Number(input.dataset.revision)] = input.value;
      markSaved();
      updatePreview();
    });
  });

  document.querySelectorAll("[data-check]").forEach((input) => {
    input.addEventListener("change", () => {
      toggleChecklist(input.dataset.check, input.checked);
      markSaved();
      updatePreview();
    });
  });

  const copyButton = $("#copyPrompt");
  if (copyButton) {
    copyButton.addEventListener("click", async () => {
      await navigator.clipboard.writeText(buildPromptSet("basic")[0]);
      copyButton.textContent = "복사됨";
      setTimeout(() => (copyButton.textContent = "대표 프롬프트 복사"), 1200);
    });
  }
}

function buildPrompt(extraFocus = "") {
  const keywords = state.concept.keywords.join(", ");
  const palette = state.concept.palette.colors.join(", ");
  return `Professional fashion lookbook photography of a ${state.prompt.model}. Outfit: ${state.prompt.garment}. Materials: ${state.prompt.material}. Silhouette: ${state.prompt.silhouette}. Color direction: ${state.prompt.color}. Background: ${state.prompt.background}. Lighting: ${state.prompt.lighting}. Concept keywords: ${keywords}. Palette reference: ${palette}. ${extraFocus} Full-body composition, clear garment details, no text, no logo, no watermark.`;
}

function buildPromptSet(type) {
  const base = [
    buildPrompt("Focus on garment silhouette and portfolio-ready clarity."),
    buildPrompt("Focus on material texture, layered styling, and color harmony."),
    buildPrompt("Focus on mood, background, and professional lookbook composition.")
  ];
  if (type === "basic") return base;
  return base.map((prompt, index) => `${prompt} Revision ${index + 1}: make the ${["lighting softer and more editorial", "fabric texture more visible", "background cleaner for page editing"][index]}.`);
}

function toggleLimited(list, value, limit) {
  if (list.includes(value)) {
    list.splice(list.indexOf(value), 1);
    return;
  }
  if (list.length < limit) list.push(value);
}

function toggleChecklist(id, checked) {
  if (checked && !state.portfolio.checklist.includes(id)) state.portfolio.checklist.push(id);
  if (!checked) state.portfolio.checklist = state.portfolio.checklist.filter((item) => item !== id);
}

function moveSequence(id, direction) {
  const index = state.sequence.indexOf(id);
  const nextIndex = index + direction;
  if (index < 0 || nextIndex < 0 || nextIndex >= state.sequence.length) return;
  const next = [...state.sequence];
  const temp = next[index];
  next[index] = next[nextIndex];
  next[nextIndex] = temp;
  state.sequence = next;
  markSaved();
  render();
}

function updatePreview() {
  const selected = state.sequence.map((id) => looks.find((look) => look.id === id)).filter(Boolean);
  const selectedValid = selected.length >= 8 && selected.length <= 12;
  $("#previewCount").textContent = `${selected.length}장`;
  $("#previewContent").innerHTML = `
    <section class="preview-block">
      <h3>강의 정보</h3>
      <dl class="concept-summary">
        <div><dt>강의명</dt><dd>${course.title}</dd></div>
        <div><dt>시간</dt><dd>${course.totalTime}</dd></div>
        <div><dt>도구</dt><dd>${course.tools.join(", ")}</dd></div>
        <div><dt>결과물</dt><dd>${course.finalOutput}</dd></div>
      </dl>
    </section>
    <section class="preview-block">
      <h3>콘셉트 시트</h3>
      <dl class="concept-summary">
        <div><dt>프로젝트</dt><dd>${state.concept.brand || "미입력"}</dd></div>
        <div><dt>시즌</dt><dd>${state.concept.season || "미입력"}</dd></div>
        <div><dt>타깃</dt><dd>${state.concept.target || "미입력"}</dd></div>
        <div><dt>무드</dt><dd>${state.concept.mood || "미입력"}</dd></div>
      </dl>
      <div class="tag-row">${state.concept.keywords.map((keyword) => `<span>${keyword}</span>`).join("")}</div>
      <div class="swatch-row">${state.concept.palette.colors.map((color) => `<span style="background:${color}"></span>`).join("")}</div>
    </section>
    <section class="preview-block">
      <h3>산출물 현황</h3>
      <div class="status-grid">
        ${statusItem("키워드", `${state.concept.keywords.length}/5`, state.concept.keywords.length >= 3 && state.concept.keywords.length <= 5)}
        ${statusItem("프롬프트", "6/6", true)}
        ${statusItem("스타일 세트", "5/5", true)}
        ${statusItem("선정 이미지", `${selected.length}/8~12`, selectedValid)}
        ${statusItem("포트폴리오", state.portfolio.checklist.length >= 5 ? "점검 완료" : `${state.portfolio.checklist.length}/6`, state.portfolio.checklist.length >= 5)}
        ${statusItem("발표", state.presentation.script ? "작성됨" : "미작성", Boolean(state.presentation.script))}
      </div>
    </section>
    <section class="preview-block">
      <h3>프롬프트 6종</h3>
      <p class="prompt-preview">${buildPromptSet("basic")[0]}</p>
    </section>
    <section class="preview-block">
      <h3>선정 이미지</h3>
      <div class="selected-preview">${selected.map((look) => `
        <figure><img src="${look.src}" alt="${look.name}" /><figcaption>${roleLabels[state.roles[look.id]] || "미선택"} · ${look.name}</figcaption></figure>
      `).join("")}</div>
    </section>
    <section class="preview-block">
      <h3>발표 요약</h3>
      <p class="prompt-preview">${state.presentation.script}</p>
    </section>
  `;
}

function statusItem(label, value, ok) {
  return `<div class="status-item ${ok ? "ok" : "warn"}"><span>${label}</span><strong>${value}</strong></div>`;
}

function markSaved() {
  const status = $("#saveStatus");
  status.textContent = "작업 반영됨";
  setTimeout(() => (status.textContent = "브라우저 상태 저장"), 900);
}

function renderCourseMeta() {
  $("#courseKicker").textContent = `${course.totalTime} · 6차시`;
  $("#courseTitle").textContent = course.title;
  $("#courseBadges").innerHTML = [...course.tools, course.finalOutput].map((item) => `<span>${item}</span>`).join("");
}

function render() {
  renderCourseMeta();
  renderNav();
  renderLesson();
  updatePreview();
}

$("#prevLesson").addEventListener("click", () => {
  state.lesson = Math.max(1, state.lesson - 1);
  render();
});

$("#nextLesson").addEventListener("click", () => {
  state.lesson = Math.min(lessons.length, state.lesson + 1);
  render();
});

$("#printLookbook").addEventListener("click", () => window.print());

$("#downloadJson").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify({ course, lessons, state }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "fashion-lookbook-course-work.json";
  link.click();
  URL.revokeObjectURL(url);
});

render();
