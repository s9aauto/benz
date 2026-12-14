/* S9 벤츠 차종 선택 — 아임웹 benz_select 위젯(2026-09 제작) 그대로, 링크만 같은 페이지의 ?series=<key> 로 (2026-12-15)
   loader.js 가 ?series= 없는 주소에서 select.css 와 함께 불러옴. 단독으로도 됨:
     <section id="s9-mb-page"></section> + select.css + select.js
   · 카드 이미지·연식·섀시코드·검색 보조어는 아래 mbModels 에서 고침 (image 가 비면 차체 실루엣 아이콘)
   · 클래스를 추가하면 mbModels 한 줄 + loader.js 의 SERIES 한 줄 + pages/<key>.css|js
   수정 후: git push → https://purge.jsdelivr.net/gh/s9aauto/benz@main/pages/select.js (+ select.css) */
(function () {
  var host = document.getElementById("s9-mb-page");
  if (!host) { host = document.createElement("section"); host.id = "s9-mb-page"; var cs = document.currentScript; (cs && cs.parentNode ? cs.parentNode : document.body).insertBefore(host, cs || null); }
  var sel = document.createElement("section"); sel.id = "s9-mb-model-selector"; sel.innerHTML = "<div class=\"s9-wrap\">\n    <div class=\"s9-head\">\n      <div>\n        <p class=\"s9-eyebrow\"><span class=\"s9-stripe\"></span> MERCEDES-BENZ LINEUP</p>\n        <h2 class=\"s9-title\">Mercedes-Benz 차종 선택</h2>\n        <p class=\"s9-sub\">\n          차종을 선택하면 해당 Mercedes-Benz 제원·정보 페이지로 이동합니다.\n        </p>\n      </div>\n\n      <div class=\"s9-search-box\">\n        <svg class=\"s9-search-ico\" viewBox=\"0 0 24 24\" fill=\"none\" aria-hidden=\"true\">\n          <circle cx=\"11\" cy=\"11\" r=\"7\" stroke=\"currentColor\" stroke-width=\"2\"/>\n          <path d=\"M20 20l-3.2-3.2\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\"/>\n        </svg>\n        <input class=\"s9-search\" id=\"s9MbSearch\" type=\"text\" autocomplete=\"off\"\n               aria-label=\"차종 검색\" placeholder=\"차종 검색  예: E, GLC, W213, EQE\">\n        <button class=\"s9-clear\" id=\"s9MbClear\" type=\"button\" aria-label=\"검색어 지우기\">✕</button>\n      </div>\n    </div>\n\n    <div class=\"s9-tabs\" id=\"s9MbTabs\">\n      <button class=\"s9-tab active\" data-filter=\"all\">전체 <span class=\"s9-count\"></span></button>\n      <button class=\"s9-tab\" data-filter=\"sedan\">세단 · 해치 <span class=\"s9-count\"></span></button>\n      <button class=\"s9-tab\" data-filter=\"coupe\">쿠페 <span class=\"s9-count\"></span></button>\n      <button class=\"s9-tab\" data-filter=\"suv\">SUV <span class=\"s9-count\"></span></button>\n      <button class=\"s9-tab\" data-filter=\"sport\">로드스터 · 스포츠 <span class=\"s9-count\"></span></button>\n      <button class=\"s9-tab\" data-filter=\"eq\">EQ 전기차 <span class=\"s9-count\"></span></button>\n    </div>\n\n    <div class=\"s9-resultline\" id=\"s9MbResult\"></div>\n\n    <div class=\"s9-grid\" id=\"s9MbGrid\"></div>\n\n    <div class=\"s9-empty\" id=\"s9MbEmpty\">\n      <p>‘<b id=\"s9MbEmptyKw\"></b>’에 대한 검색 결과가 없습니다.</p>\n      <button class=\"s9-reset\" id=\"s9MbReset\" type=\"button\">검색 초기화</button>\n    </div>\n  </div>"; host.innerHTML = ""; host.appendChild(sel);

      /*
        데이터 기준 : 국내 판매 기준 (다나와 자동차 세대별 판매기간 · 메르세데스-벤츠 코리아 출시 보도, 2026-09 확인)
                    - 국내 미출시 세대(A W168/W169, B W247, GL X164 등)는 제외
                    - year  : 첫 국내 출시 세대 시작 ~ 마지막 세대 판매 종료 ('현재' 가 없으면 단종 표시)
                    - 2003 이전(한성자동차 수입 시기) 연도는 다나와 등록 기준
        url   : (구) 차종별 제원 페이지 주소 — loader.js 로 띄울 때는 쓰지 않고 key 로 같은 페이지의 ?series=<key> 를 연다
        key   : loader.js 의 SERIES 키 (pages/<key>.css|js)
        image : 아임웹에 업로드한 이미지 링크를 넣으세요. 비워두면 차체 실루엣 아이콘이 표시됩니다.
        codes : 카드에 표시되는 섀시코드(국내 판매 세대만). 검색에도 사용됩니다.
        alias : 화면에 표시되지 않는 검색 보조어 (한글 표기·구 명칭·파생 코드 등)
        label : 배지 문구 개별 지정 (없으면 type 기본값 사용)
      */
      const mbModels = [
        /* ---- 세단 · 해치 ---- */
        { name: "A-Class", year: "2013 - 현재", type: "sedan", label: "HATCH", body: "hatch", codes: "W176 · W177", alias: "A클래스 에이클래스 V177 세단", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/a66db11bf59b8.png", url: "https://s9a.co.kr/a_class_data", key: "a_class" },
        { name: "B-Class", year: "2005 - 2019", type: "sedan", label: "TOURER", body: "mpv", codes: "W245 · W246", alias: "B클래스 비클래스", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/c971620577dab.png", url: "https://s9a.co.kr/b_class_data", key: "b_class" },
        { name: "C-Class", year: "2001 - 현재", type: "sedan", body: "sedan", codes: "W203 · W204 · W205 · W206", alias: "C클래스 씨클래스 C205 A205 쿠페 카브리올레", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/c6b80d6c5572a.png", url: "https://s9a.co.kr/c_class_data", key: "c_class" },
        { name: "E-Class", year: "2002 - 현재", type: "sedan", body: "sedan", codes: "W211 · W212 · W213 · W214", alias: "E클래스 이클래스 C207 A207 C238 A238 쿠페 카브리올레", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/4771b11ac3128.png", url: "https://s9a.co.kr/e_class_data", key: "e_class" },
        { name: "S-Class", year: "1999 - 현재", type: "sedan", body: "sedan", codes: "W220 · W221 · W222 · W223", alias: "S클래스 에스클래스 마이바흐 V223 C217 A217", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/e50ef95e99e2c.png", url: "https://s9a.co.kr/s_class_data", key: "s_class" },

        /* ---- 쿠페 ---- */
        { name: "CL", year: "1999 - 2014", type: "coupe", body: "coupe", codes: "C215 · C216", alias: "씨엘 CL클래스", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/495acb065f9e7.png", url: "https://s9a.co.kr/cl_data", key: "cl_class" },
        { name: "CLA", year: "2014 - 현재", type: "coupe", body: "coupe", codes: "C117 · C118 · C174", alias: "씨엘에이 슈팅브레이크 X117 X118 일렉트릭 전기 EV", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/9f47ee4059a4f.png", url: "https://s9a.co.kr/cla_data", key: "cla" },
        { name: "CLS", year: "2005 - 2023", type: "coupe", body: "coupe", codes: "C219 · C218 · C257", alias: "씨엘에스 W219 X218 슈팅브레이크", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/923571c55ede1.png", url: "https://s9a.co.kr/cls_data", key: "cls" },
        { name: "CLE", year: "2024 - 현재", type: "coupe", body: "coupe", codes: "C236", alias: "씨엘이 A236 카브리올레", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/12081a61bedc4.png", url: "https://s9a.co.kr/cle_data", key: "cle" },

        /* ---- SUV ---- */
        { name: "GLA", year: "2014 - 현재", type: "suv", body: "suv", codes: "X156 · H247", alias: "지엘에이", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/75b1694f57ff0.png", url: "https://s9a.co.kr/gla_data", key: "gla" },
        { name: "GLB", year: "2020 - 현재", type: "suv", body: "suv", codes: "X247", alias: "지엘비", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/36a1fd8c6c911.png", url: "https://s9a.co.kr/glb_data", key: "glb" },
        { name: "GLC", year: "2016 - 현재", type: "suv", body: "suv", codes: "X253 · X254", alias: "지엘씨 C253 C254 GLC쿠페 X540 일렉트릭 전기", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/ae0fb853a17ab.png", url: "https://s9a.co.kr/glc_data", key: "glc" },
        { name: "M/GLE", year: "1997 - 현재", type: "suv", body: "suv", codes: "W163 · W164 · W166 · V167", alias: "ML M클래스 엠클래스 GLE 지엘이 W167 C292 C167 GLE쿠페", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/fbe825235d4c5.png", url: "https://s9a.co.kr/m_gle_data", key: "gle" },
        { name: "GLS", year: "2016 - 현재", type: "suv", body: "suv", codes: "X166 · X167", alias: "GL GL클래스 지엘에스 X164 마이바흐", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/45c440c99d5be.png", url: "https://s9a.co.kr/gls_data", key: "gls" },
        { name: "GLK", year: "2009 - 2015", type: "suv", body: "suv", codes: "X204", alias: "지엘케이", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/29657c92cbbf5.png", url: "https://s9a.co.kr/glk_data", key: "glk" },
        { name: "G-Class", year: "2012 - 현재", type: "suv", body: "offroad", codes: "W463 · W463 (2019~) · WN463", alias: "G클래스 지클래스 G바겐 지바겐 겔렌데바겐 W463b G580 일렉트릭 전기", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/8244a586661e3.png", url: "https://s9a.co.kr/g_class_data", key: "g_class" },

        /* ---- 로드스터 · 스포츠 ---- */
        { name: "SL", year: "1989 - 현재", type: "sport", body: "roadster", codes: "R129 · R230 · R231 · R232", alias: "에스엘 SL클래스 마이바흐", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/1fdc9668cd871.png", url: "https://s9a.co.kr/sl_data", key: "sl" },
        { name: "SLK", year: "1996 - 2020", type: "sport", body: "roadster", codes: "R170 · R171 · R172", alias: "에스엘케이 SLC", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/7caaf79c58b67.png", url: "https://s9a.co.kr/slk_data", key: "slk" },
        { name: "AMG GT", year: "2015 - 현재", type: "sport", label: "SPORTS", body: "sports", codes: "C190 · R190 · X290 · C192", alias: "에이엠지 GT로드스터 4도어 쿠페", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/2c6a86c002c27.png", url: "https://s9a.co.kr/amg_gt_data", key: "amg_gt" },
        { name: "SLS", year: "2010 - 2014", type: "sport", label: "SPORTS", body: "sports", codes: "C197 · R197", alias: "SLS AMG 에스엘에스 걸윙", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/e1abb47f1d8f3.png", url: "https://s9a.co.kr/sls_data", key: "sls" },

        /* ---- EQ 전기차 ---- */
        { name: "EQA", year: "2021 - 현재", type: "eq", body: "ev", codes: "H243", alias: "이큐에이", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/255addc3a724c.png", url: "https://s9a.co.kr/eqa_data", key: "eqa" },
        { name: "EQB", year: "2022 - 현재", type: "eq", body: "ev", codes: "X243", alias: "이큐비", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/0ed21b474cdc0.png", url: "https://s9a.co.kr/eqb_data", key: "eqb" },
        { name: "EQC", year: "2019 - 2022", type: "eq", body: "ev", codes: "N293", alias: "이큐씨", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/8ea56f374739c.png", url: "https://s9a.co.kr/eqc_data", key: "eqc" },
        { name: "EQE", year: "2022 - 현재", type: "eq", body: "ev", codes: "V295 · X294", alias: "이큐이 EQE SUV", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/31714e97314eb.png", url: "https://s9a.co.kr/eqe_data", key: "eqe" },
        { name: "EQS", year: "2021 - 현재", type: "eq", body: "ev", codes: "V297 · X296", alias: "이큐에스 EQS SUV 마이바흐", image: "https://cdn.imweb.me/upload/S2021110253d18bba1286f/6b96db51cbdd4.png", url: "https://s9a.co.kr/eqs_data", key: "eqs" }
        /* 미포함: V-Class · R-Class · 마이바흐 단독 카드 · 일렉트릭 GLB(2026 출시 예정) — 필요 시 항목 추가 */
      ];

      const grid = sel.querySelector("#s9MbGrid");
      const search = sel.querySelector("#s9MbSearch");
      const clearBtn = sel.querySelector("#s9MbClear");
      const tabs = sel.querySelectorAll("#s9MbTabs .s9-tab");
      const empty = sel.querySelector("#s9MbEmpty");
      const emptyKw = sel.querySelector("#s9MbEmptyKw");
      const resetBtn = sel.querySelector("#s9MbReset");
      const resultLine = sel.querySelector("#s9MbResult");

      let currentFilter = "all";

      /* 배지 기본 문구 / 검색용 한글 분류명 */
      const TYPE_LABEL = { sedan: "SEDAN", coupe: "COUPE", suv: "SUV", sport: "ROADSTER", eq: "EV" };
      const TYPE_KO = { sedan: "세단 해치", coupe: "쿠페", suv: "SUV 에스유브이", sport: "로드스터 스포츠 컨버터블", eq: "EQ 전기차 전기 EV 일렉트릭" };

      function esc(value) {
        return String(value || "")
          .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;").replace(/'/g, "&#039;");
      }

      /* 검색 정규화: 대소문자·공백·하이픈·점 무시 (예: "a class", "A-Class", "w 213" 모두 매칭) */
      function norm(value) {
        return String(value || "").toLowerCase().replace(/[\s\-_.·\/]/g, "");
      }

      function isDiscontinued(year) {
        return !/현재|concept|custom/i.test(year);
      }

      function labelOf(item) {
        return item.label || TYPE_LABEL[item.type] || "MODEL";
      }

      function carSvg(body) {
        const common = `
          <circle cx="38" cy="66" r="9" fill="#111827"/>
          <circle cx="104" cy="66" r="9" fill="#111827"/>
          <circle cx="38" cy="66" r="4" fill="#ffffff"/>
          <circle cx="104" cy="66" r="4" fill="#ffffff"/>
          <path d="M23 66H13c-3 0-5-2-5-5v-9c0-3 2-5 5-5h8" fill="none" stroke="#111827" stroke-width="4" stroke-linecap="round"/>
          <path d="M119 47h8c3 0 5 2 5 5v9c0 3-2 5-5 5h-9" fill="none" stroke="#111827" stroke-width="4" stroke-linecap="round"/>
        `;
        const shapes = {
          suv: `<path d="M18 47c8-16 22-24 43-24h26c17 0 29 8 37 24" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M24 47h94c8 0 15 7 15 15v4H9v-4c0-8 7-15 15-15z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M51 28v19M84 28v19" stroke="#111827" stroke-width="3"/>`,
          sedan: `<path d="M22 49c10-14 25-21 44-21h14c17 0 29 7 39 21" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M19 49h101c8 0 14 6 14 14v3H8v-3c0-8 5-14 11-14z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M60 31v18M87 31v18" stroke="#111827" stroke-width="3"/>`,
          coupe: `<path d="M24 51c15-16 33-23 56-21 17 1 31 8 41 21" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M17 51h103c8 0 14 5 14 12v3H8v-3c0-7 4-12 9-12z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M73 32v19" stroke="#111827" stroke-width="3"/>`,
          hatch: `<path d="M24 48c8-15 21-22 39-22h18c18 0 31 8 39 22" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M18 48h102c8 0 14 6 14 14v4H8v-4c0-8 5-14 10-14z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M55 29v19M82 29v19" stroke="#111827" stroke-width="3"/>`,
          roadster: `<path d="M28 52c14-13 27-18 44-18h12c12 0 23 6 34 18" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M17 52h103c8 0 14 5 14 12v2H8v-2c0-7 4-12 9-12z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M73 36v16" stroke="#111827" stroke-width="3"/>`,
          sports: `<path d="M30 53c13-14 30-20 51-19 15 1 27 7 37 19" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M15 53h106c8 0 13 5 13 11v3H8v-3c0-6 3-11 7-11z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M86 36v17" stroke="#111827" stroke-width="3"/>`,
          offroad: `<path d="M28 47V29c0-3 2-5 5-5h56c3 0 5 1 7 3l18 20" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M23 47h96c8 0 14 6 14 14v5H9v-5c0-8 6-14 14-14z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M52 24v23M78 26v21" stroke="#111827" stroke-width="3"/>`,
          ev: `<path d="M25 48c9-15 22-22 40-22h16c18 0 31 8 39 22" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M18 48h102c8 0 14 6 14 14v4H8v-4c0-8 5-14 10-14z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M68 34l-8 14h10l-5 13 15-19H69l6-8z" fill="#111827"/>`,
          mpv: `<path d="M20 48c9-16 22-24 42-24h20c18 0 31 8 40 24" fill="#f3f4f6" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M18 48h103c8 0 14 6 14 14v4H8v-4c0-8 5-14 10-14z" fill="#e5e7eb" stroke="#111827" stroke-width="4" stroke-linejoin="round"/><path d="M52 28v20M80 28v20" stroke="#111827" stroke-width="3"/>`
        };
        return `<svg viewBox="0 0 142 82" role="img" aria-label="car icon">${shapes[body] || shapes.sedan}${common}</svg>`;
      }

      function renderVehicle(item) {
        if (item.image && item.image.trim() !== "") {
          return `<img class="s9-img" src="${esc(item.image)}" alt="Mercedes-Benz ${esc(item.name)}" loading="lazy" data-body="${esc(item.body)}">`;
        }
        return carSvg(item.body);
      }

      function bindImageFallback() {
        grid.querySelectorAll(".s9-img").forEach(function (img) {
          img.addEventListener("error", function () {
            const body = img.getAttribute("data-body") || "sedan";
            img.parentElement.innerHTML = carSvg(body);
          });
        });
      }

      // 탭별 개수 표시
      function setTabCounts() {
        tabs.forEach(function (tab) {
          const f = tab.getAttribute("data-filter");
          const n = f === "all" ? mbModels.length : mbModels.filter(function (m) { return m.type === f; }).length;
          const span = tab.querySelector(".s9-count");
          if (span) span.textContent = n;
        });
      }

      function matches(item, keyword) {
        if (!keyword) return true;
        /* 필드 사이는 "|" 로 구분 — 공백 제거 후 필드가 붙어 엉뚱한 문자열이 생기는 것을 방지 */
        const hay = norm([
          item.name, item.year, item.codes, item.alias,
          item.type, labelOf(item), TYPE_KO[item.type]
        ].join("|"));
        return hay.includes(keyword);
      }

      function render() {
        const keyword = norm(search.value);
        clearBtn.classList.toggle("show", search.value.trim().length > 0);

        const filtered = mbModels.filter(function (item) {
          const matchFilter = currentFilter === "all" || item.type === currentFilter;
          return matchFilter && matches(item, keyword);
        });

        grid.innerHTML = filtered.map(function (item, i) {
          const disc = isDiscontinued(item.year);
          return `
            <a class="s9-card" href="${esc(window.__s9SeriesUrl ? window.__s9SeriesUrl(item.key) : item.url)}" data-type="${esc(item.type)}" aria-label="Mercedes-Benz ${esc(item.name)} 정보 보기" style="animation-delay:${Math.min(i * 24, 240)}ms">
              <span class="s9-badge${disc ? " disc" : ""}">${esc(labelOf(item))}</span>
              <span class="s9-arrow" aria-hidden="true">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none"><path d="M7 17L17 7M17 7H9M17 7V15" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </span>
              <div class="s9-icon">${renderVehicle(item)}</div>
              <div class="s9-model">${esc(item.name)}</div>
              <div class="s9-year">${esc(item.year)}</div>
              ${item.codes ? `<div class="s9-codes">${esc(item.codes)}</div>` : ""}
            </a>`;
        }).join("");

        bindImageFallback();

        const hasResult = filtered.length > 0;
        empty.style.display = hasResult ? "none" : "block";
        if (!hasResult) emptyKw.textContent = search.value.trim() || "(검색어 없음)";

        resultLine.innerHTML = hasResult ? `총 <b>${filtered.length}</b>개 차종` : "";
      }

      tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          tabs.forEach(function (t) { t.classList.remove("active"); });
          tab.classList.add("active");
          currentFilter = tab.getAttribute("data-filter");
          render();
        });
      });

      search.addEventListener("input", render);

      clearBtn.addEventListener("click", function () {
        search.value = "";
        search.focus();
        render();
      });

      resetBtn.addEventListener("click", function () {
        search.value = "";
        tabs.forEach(function (t) { t.classList.remove("active"); });
        tabs[0].classList.add("active");
        currentFilter = "all";
        render();
        search.focus();
      });

      setTabCounts();
      render();
})();
