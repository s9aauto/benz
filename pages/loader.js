/* S9 벤츠 정비제원 — 한 페이지 로더 (2026-12-15 · 2026-12-28 버전표 방식으로 변경) · s9aauto/bmw 의 pages/loader.js 와 같은 방식
   아임웹 페이지 하나(예: s9a.co.kr/benz_select)에 아래 2줄만 두면, 주소의 ?series= 값으로 클래스 번들을 골라 띄웁니다.
     <section id="s9-mb-page" data-token="(회원 토큰)"></section>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/benz@main/pages/loader.js"></script>
   · /benz_select?series=s_class → pages/s_class.css + s_class.js
     (?series=s · ?series=S클래스 · ?series=mb_s · ?series=s_class_data · ?s=gle · ?series=m_gle · #eqs 도 됨)
   · 시리즈가 없으면 이 페이지 안에 벤츠 차종 선택 화면(select.css/select.js)을 띄움 → 카드를 누르면 같은 페이지에 ?series= 가 붙어 열림
   · 제원 화면의 "벤츠 차종 선택" 버튼은 같은 페이지(?series= 없이)로 돌아옴
   [2026-12-28] 차종 파일 반영 순서 (BMW 와 같음): ① 번들(css/js) 커밋·푸시 → ② 그 커밋 SHA(40자)를 Supabase 표 s9_page_versions(key='benz').data 의 "ref" 에,
     판 이름을 "v"/"series" 에 넣음(SQL update) — 즉시 반영, 퍼지 불필요. (같은 값을 pages/versions.json 과 아래 내장값에도 적어 두면 Supabase 가 안 될 때의 예비가 됨)
     번들은 @<커밋> 주소(영구 캐시)로 받으므로 번들 파일 퍼지가 필요 없고 css/js 가 다른 판으로 섞여 나오지 않음.
     차종 번들은 생성물 — s9aauto/bmw 의 tools/build_brand.py mb 로 만든다 (공통 틀 pages/4series.js · 벤츠 규칙 tools/brands/mb.py).
   이 로더 파일 자체를 고쳤을 때만: git push → https://purge.jsdelivr.net/gh/s9aauto/benz@main/pages/loader.js (한 번만) */
(function(){
  'use strict';
  var CDN = window.S9_MB_CDN || 'https://cdn.jsdelivr.net/gh/s9aauto/benz@main/pages/';   // 로컬 테스트·버전 고정 시 window.S9_MB_CDN 으로 바꿀 수 있음
  var V='20261228a';   // 버전표를 읽지 못했을 때 쓰는 값 (평소에는 버전표의 v)
  var VS={ 'a_class':'20261228a', 'b_class':'20261228a', 'c_class':'20261228a', 'e_class':'20261228a', 's_class':'20261228a', 'cl_class':'20261228a', 'cla':'20261228a', 'cls':'20261228a', 'cle':'20261228a', 'gla':'20261228a', 'glb':'20261228a', 'glc':'20261228a', 'gle':'20261228a', 'gls':'20261228a', 'glk':'20261228a', 'g_class':'20261228a', 'sl':'20261228a', 'slk':'20261228a', 'amg_gt':'20261228a', 'sls':'20261228a', 'eqa':'20261228a', 'eqb':'20261228a', 'eqc':'20261228a', 'eqe':'20261228a', 'eqs':'20261228a' };
  // 버전표의 ref(커밋 SHA 40자)가 있으면 차종 번들(css/js)과 선택 화면은 @main 이 아니라 그 커밋에서 받음 (jsDelivr 가 영구 캐시 → 퍼지 불필요)
  var REF='9677acc67c2d869a47cda03efa2de38b0c1d1283';   // 버전표를 읽지 못했을 때 쓰는 커밋 (평소에는 버전표의 ref). 비어 있으면 @main
  // 버전표는 Supabase(page-versions, 캐시 없음)에서 먼저 읽고, 안 되면 jsDelivr 의 versions.json, 그것도 안 되면 위 내장값
  var VER_API='https://sdzcpjogqvhqkrbvzoxx.supabase.co/functions/v1/page-versions?key=benz';
  function base(){ return (REF && !window.S9_MB_CDN) ? ('https://cdn.jsdelivr.net/gh/s9aauto/benz@'+REF+'/pages/') : CDN; }
  // key = pages/<key>.css|js · root = 번들이 찾는 루트 id · alias = ?series= 로 받는 다른 표기 (정규화 뒤 비교)
  var SERIES = [
    { key:'a_class',  root:'s9-mb-a-class-page',  name:'A클래스',       alias:['a'] },
    { key:'b_class',  root:'s9-mb-b-class-page',  name:'B클래스',       alias:['b'] },
    { key:'c_class',  root:'s9-mb-c-class-page',  name:'C클래스',       alias:['c'] },
    { key:'e_class',  root:'s9-mb-e-class-page',  name:'E클래스',       alias:['e'] },
    { key:'s_class',  root:'s9-mb-s-class-page',  name:'S클래스',       alias:['s','maybach','마이바흐'] },
    { key:'cl_class', root:'s9-mb-cl-class-page', name:'CL클래스',      alias:['cl'] },
    { key:'cla',      root:'s9-mb-cla-page',      name:'CLA',           alias:[] },
    { key:'cls',      root:'s9-mb-cls-page',      name:'CLS',           alias:[] },
    { key:'cle',      root:'s9-mb-cle-page',      name:'CLE',           alias:[] },
    { key:'gla',      root:'s9-mb-gla-page',      name:'GLA',           alias:[] },
    { key:'glb',      root:'s9-mb-glb-page',      name:'GLB',           alias:[] },
    { key:'glc',      root:'s9-mb-glc-page',      name:'GLC',           alias:[] },
    { key:'gle',      root:'s9-mb-gle-page',      name:'GLE (M클래스)', alias:['mgle','m','ml'] },
    { key:'gls',      root:'s9-mb-gls-page',      name:'GLS (GL클래스)',alias:['gl'] },
    { key:'glk',      root:'s9-mb-glk-page',      name:'GLK',           alias:[] },
    { key:'g_class',  root:'s9-mb-g-class-page',  name:'G클래스',       alias:['g','gwagen','gelaende'] },
    { key:'sl',       root:'s9-mb-sl-page',       name:'SL',            alias:[] },
    { key:'slk',      root:'s9-mb-slk-page',      name:'SLK · SLC',     alias:['slc'] },
    { key:'amg_gt',   root:'s9-mb-amg-gt-page',   name:'AMG GT',        alias:['amggt','gt'] },
    { key:'sls',      root:'s9-mb-sls-page',      name:'SLS AMG',       alias:['slsamg'] },
    { key:'eqa',      root:'s9-mb-eqa-page',      name:'EQA',           alias:[] },
    { key:'eqb',      root:'s9-mb-eqb-page',      name:'EQB',           alias:[] },
    { key:'eqc',      root:'s9-mb-eqc-page',      name:'EQC',           alias:[] },
    { key:'eqe',      root:'s9-mb-eqe-page',      name:'EQE',           alias:['eqesuv'] },
    { key:'eqs',      root:'s9-mb-eqs-page',      name:'EQS',           alias:['eqssuv'] }
  ];
  // 클래스를 추가하면 여기에 한 줄 + pages/<key>.css|js + select.js 의 mbModels
  var BY = {}; SERIES.forEach(function(s){ BY[s.key]=s; BY[s.key.replace(/_/g,'')]=s; (s.alias||[]).forEach(function(a){ BY[a]=s; }); });
  // 주소의 시리즈 값 정규화: 소문자 · mb_/benz_/mercedes 접두어 제거 · _data 접미어 제거 · class/클래스 표기 제거 · 영숫자만
  function norm(v){
    v=String(v||'').toLowerCase().trim();
    if(!v) return '';
    v=v.replace(/^(mb|benz|mercedes(-?benz)?|메르세데스|벤츠)[_\-\s]*/,'').replace(/[_\-\s]*data$/,'').replace(/[_\-\s]*(class|클래스)[_\-\s]*/g,'').replace(/[^a-z0-9가-힣]/g,'');
    return v;
  }
  function find(v){ var k=norm(v); if(!k) return null; return BY[k]||BY[k.replace(/클래스|class/g,'')]||null; }
  function pick(){
    var q; try{ q=new URLSearchParams(location.search); }catch(e){ q=null; }
    var cand=[q&&q.get('series'), q&&q.get('s'), q&&q.get('model'), q&&q.get('class'), (location.hash||'').replace(/^#/,'')];
    for(var i=0;i<cand.length;i++){ var s=find(cand[i]); if(s) return s; }
    return null;
  }
  var cs=document.currentScript;
  var root=document.getElementById('s9-mb-page');
  if(!root){ root=document.createElement('section'); root.id='s9-mb-page'; (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(root, cs||null); }
  var cfg=pick();
  // 제원 화면의 "벤츠 차종 선택" 버튼 → 같은 페이지(?series= 없이) = 선택 화면
  window.__s9SelectUrl=function(){ return location.pathname; };
  window.__s9SeriesUrl=function(key){ return location.pathname+'?series='+encodeURIComponent(key); };
  window.S9_MB_SERIES=SERIES;

  function start(){
  // ── 시리즈 없음: 차종 선택 화면 (pages/select.css + select.js) ──
  if(!cfg){
    var sl=document.createElement('link'); sl.rel='stylesheet'; sl.href=base()+'select.css?v='+V; document.head.appendChild(sl);
    var ss=document.createElement('script'); ss.src=base()+'select.js?v='+V; ss.async=false;
    ss.onerror=function(){ root.innerHTML='<div style="padding:24px;color:#b91c1c;font-size:14px">차종 선택 화면을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</div>'; };
    (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(ss, cs?cs.nextSibling:null);
    return;
  }

  // ── 클래스 번들 불러오기 ──
  root.id=cfg.root;                                  // 번들이 찾는 루트 id (data-token 은 같은 요소에 그대로 남음)
  root.setAttribute('data-series', cfg.key);
  try{ document.title=document.title.replace(/^(벤츠|Benz|Mercedes)[^|·-]*/,'벤츠 '+cfg.name+' 정비제원'); }catch(e){}
  var link=document.createElement('link'); link.rel='stylesheet'; link.href=base()+cfg.key+'.css?v='+(VS[cfg.key]||V); document.head.appendChild(link);
  var sc=document.createElement('script'); sc.src=base()+cfg.key+'.js?v='+(VS[cfg.key]||V); sc.async=false;
  sc.onerror=function(){ root.innerHTML='<div style="padding:24px;color:#b91c1c;font-size:14px">정비제원 페이지를 불러오지 못했습니다 ('+cfg.key+'). 잠시 후 다시 시도해 주세요.</div>'; };
  (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(sc, cs?cs.nextSibling:null);
  }

  // ── 버전표를 새로 읽은 뒤 시작 (3.5초 안에 못 읽으면 위의 내장값으로 시작) ──
  var began=false;
  function go(j){ if(began) return; began=true;
    try{ if(j&&typeof j==='object'){ if(j.v&&/^[0-9a-z]{6,20}$/i.test(String(j.v))){ V=String(j.v); for(var k0 in VS){ if(Object.prototype.hasOwnProperty.call(VS,k0)) VS[k0]=V; } }   // 버전표를 읽었으면 내장 차종별 값은 버림
      if(j.series&&typeof j.series==='object'){ for(var k in j.series){ if(Object.prototype.hasOwnProperty.call(j.series,k)&&/^[0-9a-z]{6,20}$/i.test(String(j.series[k]))) VS[k]=String(j.series[k]); } }
      if(j.ref&&/^[0-9a-f]{40}$/i.test(String(j.ref))) REF=String(j.ref).toLowerCase(); } }catch(e){}
    start(); }
  try{
    var tm=setTimeout(function(){ go(null); }, 3500);
    function viaCdn(){ return fetch(CDN+'versions.json', {cache:'no-store'}).then(function(r){ return r.ok?r.json():null; }); }
    fetch(VER_API, {cache:'no-store'}).then(function(r){ return r.ok?r.json():null; })
      .then(function(j){ return (j&&j.v)?j:viaCdn(); }, viaCdn)
      .then(function(j){ clearTimeout(tm); go(j); }).catch(function(){ clearTimeout(tm); go(null); });
  }catch(e){ go(null); }
})();
