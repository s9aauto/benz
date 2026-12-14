# s9aauto/benz — 벤츠 정비제원 페이지 (아임웹 jsDelivr 로더용)

`s9aauto/bmw` 와 같은 구조입니다. 아임웹 코드 위젯에는 **로더 2줄**만 두고, 실제 화면·동작(CSS·JS)은 이 저장소의 `pages/` 파일이 jsDelivr로 서빙됩니다.
파일을 고쳐 push 한 뒤 퍼지 주소를 한 번 열면 25개 클래스 페이지가 한 번에 반영됩니다 (아임웹은 손대지 않음).

| 폴더 | 내용 |
|---|---|
| `pages/<key>.css` · `pages/<key>.js` | 클래스별 번들 25개 (a_class … s_class, cl_class, cla, cls, cle, gla … gls, glk, g_class, sl, slk, amg_gt, sls, eqa … eqs) — 원본 `benz_<key>_supabase_token_261109.html` (메인 표 줄바꿈 수정 2판) |
| `pages/loader.js` | 한 페이지 로더 — `?series=` 로 클래스 번들 선택, 없으면 차종 선택 화면 |
| `pages/select.css` · `pages/select.js` | 벤츠 차종 선택 화면 (아임웹 benz_select 위젯 디자인·검색·탭·섀시코드·이미지 그대로, 링크만 `?series=`) |
| `tools/split_loader.py` | 단일 HTML → `pages/` 분리 스크립트 (토큰 리터럴 제거 · 차종 선택 주소를 로더 값으로) |
| `tools/pages_meta.json` | 25개 페이지의 루트 id · series · 세대 이미지 목록 (분리 시 참고용) |

## 권장: 한 페이지 로더 (아임웹 페이지 1개 · 주소의 ?series= 로 클래스 선택)
```html
<section id="s9-mb-page" data-token="(회원 토큰)"></section>
<script src="https://cdn.jsdelivr.net/gh/s9aauto/benz@main/pages/loader.js"></script>
```
- `s9a.co.kr/benz_select?series=s_class` → S클래스, `?series=gle` → GLE (`?series=S클래스` · `?s=e` · `?series=mb_s` · `?series=m_gle` · `?series=eqs_data` · `#cla` 도 인식)
- `?series=` 가 없으면 같은 자리에 **벤츠 차종 선택** 화면(`select.css/js`)을 띄움 → 카드를 누르면 `?series=` 가 붙어 열림
- 그래서 **`s9a.co.kr/benz_select` 페이지의 코드 위젯을 이 2줄로 바꾸면 끝** — 선택 화면과 25개 클래스 제원이 한 페이지(`/benz_select?series=s_class` …)에서 동작. 제원 화면의 "벤츠 차종 선택" 버튼은 같은 페이지(`?series=` 없이)로 돌아옴
- 기존 클래스별 페이지(`/s_class_data` 등)를 남겨 두려면 그 페이지에 "시리즈별 로더"(아래) 를 넣거나, `/benz_select?series=s_class` 로 보내면 됨
- 차종 카드의 이미지·연식·섀시코드·검색 보조어는 `select.js` 의 `mbModels` 에서 고침 (image 가 비어 있으면 차체 실루엣 아이콘)
- `loader.js` 가 `pages/<key>.css|js` 를 불러오므로 클래스 번들을 바꿔도 아임웹은 그대로. 클래스를 추가할 때만 `loader.js` 의 SERIES 와 `select.js` 의 `mbModels` 에 한 줄씩 추가

## (대안) 클래스별 페이지 로더 (아임웹 페이지 25개 · 클래스마다 `<key>` 와 루트 id 만 다름)
```html
<section id="s9-mb-s-class-page" data-token="(회원 토큰)"></section>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/s9aauto/benz@main/pages/s_class.css">
<script src="https://cdn.jsdelivr.net/gh/s9aauto/benz@main/pages/s_class.js"></script>
```
| key | 루트 id | 아임웹 페이지 |
|---|---|---|
| a_class · b_class · c_class · e_class · s_class | `s9-mb-a-class-page` … `s9-mb-s-class-page` | `/a_class_data` … `/s_class_data` |
| cl_class · g_class | `s9-mb-cl-class-page` · `s9-mb-g-class-page` | `/cl_class_data` · `/g_class_data` |
| cla · cls · cle · gla · glb · glc · gle · gls · glk · sl · slk · amg_gt · sls · eqa · eqb · eqc · eqe · eqs | `s9-mb-<key>-page` (예: `s9-mb-amg-gt-page`) | `/cla_data` … (`gle` 는 `/m_gle_data`) |

- **회원 토큰은 저장소에 없습니다.** 루트 `<section>` 의 `data-token` 으로 넣습니다 (없으면 콘솔 경고 + 데이터 조회 실패). 공개 저장소이므로 토큰·관리자 키는 절대 커밋하지 않습니다.
- 루트 `<section>` 을 빼먹으면 스크립트가 제자리에 만들지만, 토큰을 넣으려면 직접 두는 쪽이 맞습니다.

## 수정 → 반영 순서
1. 원본 HTML(`benz_<key>_supabase_token_<날짜>.html`, 비공개 보관)을 고침
2. `python3 tools/split_loader.py --out pages dist/benz_*_supabase_token_*.html`
3. `git add pages && git commit && git push`
4. 퍼지(캐시 비우기) — 브라우저에서 한 번씩 열기. 안 열면 최대 12시간 뒤 반영
   - `https://purge.jsdelivr.net/gh/s9aauto/benz@main/pages/s_class.js`
   - `https://purge.jsdelivr.net/gh/s9aauto/benz@main/pages/s_class.css`
   - (바꾼 클래스마다 .js/.css 둘 다 · `loader.js`·`select.js`·`select.css` 를 고쳤으면 그것도)
5. 되돌리기: GitHub 에서 이전 커밋으로 revert 후 다시 퍼지

## 데이터·서버
- Supabase 프로젝트 Edge Function: `catalog`(제원·소모품·오일·작업시간·클리닝) · `labor-search` · `method-docs`(작업 매뉴얼) · `known-issues`(트러블노트) · `ai-search` · `labor-request`(수정요청 접수)
- 데이터 수정은 Supabase 표에서 직접 → 페이지 즉시 반영 (페이지 파일 수정 불필요). 클리닝 가격은 공통 가격표(`catalog_prices` brand `mb`) 저장만으로 반영
