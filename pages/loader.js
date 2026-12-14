/* S9 벤츠 정비제원 — 한 페이지 로더 (2026-12-15) · s9aauto/bmw 의 pages/loader.js 와 같은 방식
   아임웹 페이지 하나(예: s9a.co.kr/benz_select)에 아래 2줄만 두면, 주소의 ?series= 값으로 클래스 번들을 골라 띄웁니다.
     <section id="s9-mb-page" data-token="(회원 토큰)"></section>
     <script src="https://cdn.jsdelivr.net/gh/s9aauto/benz@main/pages/loader.js"></script>
   · /benz_select?series=s_class → pages/s_class.css + s_class.js
     (?series=s · ?series=S클래스 · ?series=mb_s · ?series=s_class_data · ?s=gle · ?series=m_gle · #eqs 도 됨)
   · 시리즈가 없으면 이 페이지 안에 벤츠 차종 선택 화면(select.css/select.js)을 띄움 → 카드를 누르면 같은 페이지에 ?series= 가 붙어 열림
   · 제원 화면의 "벤츠 차종 선택" 버튼은 같은 페이지(?series= 없이)로 돌아옴
   수정 후: git push → https://purge.jsdelivr.net/gh/s9aauto/benz@main/pages/loader.js */
(function(){
  'use strict';
  var CDN = window.S9_MB_CDN || 'https://cdn.jsdelivr.net/gh/s9aauto/benz@main/pages/';   // 로컬 테스트·버전 고정 시 window.S9_MB_CDN 으로 바꿀 수 있음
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

  // ── 시리즈 없음: 차종 선택 화면 (pages/select.css + select.js) ──
  if(!cfg){
    var sl=document.createElement('link'); sl.rel='stylesheet'; sl.href=CDN+'select.css'; document.head.appendChild(sl);
    var ss=document.createElement('script'); ss.src=CDN+'select.js'; ss.async=false;
    ss.onerror=function(){ root.innerHTML='<div style="padding:24px;color:#b91c1c;font-size:14px">차종 선택 화면을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.</div>'; };
    (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(ss, cs?cs.nextSibling:null);
    return;
  }

  // ── 클래스 번들 불러오기 ──
  root.id=cfg.root;                                  // 번들이 찾는 루트 id (data-token 은 같은 요소에 그대로 남음)
  root.setAttribute('data-series', cfg.key);
  try{ document.title=document.title.replace(/^(벤츠|Benz|Mercedes)[^|·-]*/,'벤츠 '+cfg.name+' 정비제원'); }catch(e){}
  var link=document.createElement('link'); link.rel='stylesheet'; link.href=CDN+cfg.key+'.css'; document.head.appendChild(link);
  var sc=document.createElement('script'); sc.src=CDN+cfg.key+'.js'; sc.async=false;
  sc.onerror=function(){ root.innerHTML='<div style="padding:24px;color:#b91c1c;font-size:14px">정비제원 페이지를 불러오지 못했습니다 ('+cfg.key+'). 잠시 후 다시 시도해 주세요.</div>'; };
  (cs&&cs.parentNode?cs.parentNode:document.body).insertBefore(sc, cs?cs.nextSibling:null);
})();
