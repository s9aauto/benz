# s9aauto/benz — 벤츠 정비제원 페이지 (아임웹 jsDelivr 로더용)

`s9aauto/bmw` 와 같은 구조입니다. 아임웹 코드 위젯에는 **로더 2줄**만 두고, 실제 화면·동작(CSS·JS)은 이 저장소의 `pages/` 파일이 jsDelivr로 서빙됩니다.
**2026-12-28부터 클래스 번들은 생성물입니다.** `s9aauto/bmw` 의 공통 틀(`pages/4series.js`)에서 `tools/build_brand.py mb` 로 만듭니다 — 열람권·구독 잠금·구독자 로그인 같은 회원제 기능이 BMW 화면과 똑같이 들어갑니다. 이 저장소의 `pages/<key>.js|css` 를 직접 고치지 마세요(다음 생성 때 덮어씁니다).
반영은 BMW 와 같은 **버전표 방식**입니다: push 한 뒤 Supabase 표 `s9_page_versions`(key `benz`)의 `v`·`ref`·`series` 만 바꾸면 즉시 반영됩니다 (아임웹·퍼지 불필요).

| 폴더 | 내용 |
|---|---|
| `pages/<key>.css` · `pages/<key>.js` | 클래스별 번들 25개 (a_class … s_class, cl_class, cla, cls, cle, gla … gls, glk, g_class, sl, slk, amg_gt, sls, eqa … eqs) — **생성물** (`s9aauto/bmw` 의 `tools/build_brand.py mb`). 벤츠만의 규칙(변속기 계열·MB 규격·제원표 줄·가격표)은 `s9aauto/bmw` 의 `tools/brands/mb.py`, 차종별 값(이름·세대 이미지)은 `tools/brands/mb_models.json` |
| `pages/versions.json` | 버전표 예비본 (평소에는 Supabase `s9_page_versions` key `benz` 를 읽음) |
| `pages/loader.js` | 한 페이지 로더 — `?series=` 로 클래스 번들 선택, 없으면 차종 선택 화면 |
| `pages/select.css` · `pages/select.js` | 벤츠 차종 선택 화면 (아임웹 benz_select 위젯 디자인·검색·탭·섀시코드·이미지 그대로, 링크만 `?series=`) |
| `tools/split_loader.py` | (2026-12-15 분리 때 쓴 스크립트 — 지금은 쓰지 않음. 예전 번들은 커밋 `e87f5ff` 에 남아 있음) |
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

## 수정 → 반영 순서 (2026-12-28~)
1. 고칠 곳을 정함 — 모두 `s9aauto/bmw` 저장소에 있음
   - 모든 브랜드 공통 화면·회원제 기능: `pages/4series.js` · `pages/4series.css`
   - 벤츠만의 규칙: `tools/brands/mb.py` / 차종별 값(세대 이미지 등): `tools/brands/mb_models.json`
2. 생성: `python3 tools/build_brand.py mb ../benz/pages --tag <판 이름, 예 20261228a>` (틀에서 바꿀 자리를 못 찾으면 멈춤)
3. 시험: `node tools/test_brand.js mb ../benz/pages --deep` (25개 차종 × 비회원·구독 회원·열람권 회원, 가짜 서버 응답)
4. 이 저장소에서 `git add pages && git commit && git push`
5. 반영: Supabase 표 `s9_page_versions` 의 key `benz` 행에서 `data.v`·`data.series` 를 새 판 이름으로, `data.ref` 를 4번 커밋의 SHA(40자)로 바꿈 → 방문자는 다음 접속부터 새 파일 (퍼지 불필요)
   - 같은 값을 `pages/versions.json` 과 `pages/loader.js` 의 내장값(`V`·`VS`·`REF`)에도 적어 두면 Supabase 가 안 될 때의 예비가 됨
6. 되돌리기: `s9_page_versions` 의 `ref`·`v` 를 이전 값으로 되돌림 (즉시). 번들은 커밋 주소(`@<SHA>`)로 받으므로 예전 커밋이 그대로 살아 있음
- `loader.js` 자체를 고쳤을 때만 퍼지가 필요: `https://purge.jsdelivr.net/gh/s9aauto/benz@main/pages/loader.js` 를 **한 번만** 엶 (여러 번 열면 jsDelivr 가 한동안 퍼지를 막음)

## 회원제 (2026-12-28~ · BMW 와 같음)
- 로그인하지 않은 방문자: 제원·소모품·오일 용량·트러블노트 제목과 증상까지. 작업시간·매뉴얼·클리닝·트러블노트 원인과 해결·AI 검색은 잠김(구독 안내)
- 99,000원 정기구독(아임웹 그룹 `S9 정기 구독`): 사이트 로그인만으로 전부 열림 / 33,000원 열람권: 차종을 열 때 1건 차감(같은 날 다시 열면 차감 없음, BMW 와 같은 통장)
- 권한은 서버가 판단함 — Supabase Edge Function 의 `tier.ts` `STRICT_PREFIXES` 에 `mb_` 가 들어 있어, 위젯에 든 예전 공용 키로는 유료 자료를 받을 수 없음

## 데이터·서버
- Supabase 프로젝트 Edge Function: `catalog`(제원·소모품·오일·작업시간·클리닝) · `labor-search` · `labor-summary`(검색 결과 요약) · `method-docs`(작업 매뉴얼) · `known-issues`(트러블노트) · `my-status`(데이터 현황·내 요청) · `ai-search` · `labor-request`(수정요청 접수) · `s9-pay`(결제 확인) · `page-versions`(버전표)
- 데이터 수정은 Supabase 표에서 직접 → 페이지 즉시 반영 (페이지 파일 수정 불필요). 클리닝 가격은 공통 가격표(`catalog_prices` brand `mb`) 저장만으로 반영
