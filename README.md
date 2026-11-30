# Matte Painter Portfolio — 사용 설명서

Next.js 15 · TypeScript · Tailwind CSS · Framer Motion 으로 만든 포트폴리오 사이트입니다.
**콘텐츠(글·이미지·영상)는 `data/site.ts` 한 파일과 `public/` 폴더만 수정하면 됩니다.**
디자인 코드(`components/`, `app/`)는 건드리지 않아도 됩니다.

---

## 0. 처음 한 번만: 내 컴퓨터에서 실행해 보기

1. [Node.js](https://nodejs.org) LTS 버전을 설치합니다.
2. 이 폴더를 압축 해제한 뒤, 폴더 안에서 터미널(맥: 터미널 / 윈도우: PowerShell)을 엽니다.
3. 아래 두 줄을 차례로 입력합니다.
   ```bash
   npm install
   npm run dev
   ```
4. 브라우저에서 `http://localhost:3000` 을 엽니다. 파일을 저장할 때마다 화면이 자동으로 바뀝니다.

> 코드 편집기는 무료인 [VS Code](https://code.visualstudio.com) 를 추천합니다.

---

## 1. 폴더 구조

```
data/site.ts          ← ★ 사이트 정보 · 프로젝트 · 콘셉트 목록 (여기만 고치면 됨)
public/
  images/
    hero/             ← 메인 배경 이미지, 쇼릴 썸네일
    posters/          ← 작품 포스터 (2:3 세로)
    projects/
      project-01/     ← 작품별 작업 이미지 (shot-01-before.jpg / shot-01-after.jpg …)
    concept/          ← 콘셉트 아트
  videos/
    showreel.mp4      ← 쇼릴 영상
components/           ← 디자인/기능 코드 (수정 불필요)
app/                  ← 페이지 주소(라우팅) (수정 불필요)
```

경로 규칙: `public/images/hero/hero.jpg` 파일은 데이터 파일에서 `"/images/hero/hero.jpg"` 로 씁니다. (`public` 은 빼고 `/` 로 시작)

---

## 2. 이미지 교체

### 메인(Hero) 배경
- 새 이미지를 `public/images/hero/` 에 넣고, `data/site.ts` 의 `heroImage` 경로를 바꿉니다.
- 같은 이름(`hero.jpg`)으로 덮어쓰면 코드 수정 없이 바로 바뀝니다.
- 권장: 가로 2560px 이상, JPG 품질 85~90.

### 작품 포스터
- `public/images/posters/project-01.jpg` 를 공식 포스터로 덮어쓰기 하세요. (2:3 비율, 예: 1200×1800)

### 작업 이미지 (Before / After)
- **BEFORE 와 AFTER 는 반드시 같은 해상도(가로·세로 픽셀이 동일)로 저장**해야 슬라이더에서 정확히 겹칩니다.
  Photoshop 에서 같은 캔버스에서 각각 내보내면 됩니다.
- 파일명 규칙: `shot-01-before.jpg`, `shot-01-after.jpg`, `shot-02-before.jpg` …
- BEFORE 가 없는 작업은 `before: ""` 로 두면 비교 슬라이더 없이 완성 이미지만 크게 보여줍니다.
- 이미지 비율(16:9, 2.39:1, 21:9 등)은 자유입니다. 잘리지 않고 원본 비율 그대로 표시됩니다.

> 현재 들어 있는 작업 이미지는 보내주신 before/after 시트를 패널별로 잘라 만든 것입니다.
> `project-01/shot-01-after.jpg` 에는 원본 시트에 있던 "3D" 글자가 그대로 남아 있습니다.

---

## 3. 쇼릴 영상 교체

`data/site.ts` → `site.showreel.src` 한 줄만 바꾸면 홈과 SHOWREEL 페이지에 동시에 적용됩니다.

```ts
src: "/videos/showreel.mp4",                         // MP4 파일 (public/videos/ 에 넣기)
src: "https://www.youtube.com/watch?v=XXXXXXXXXXX",   // YouTube
src: "https://vimeo.com/000000000",                   // Vimeo
```

- MP4 는 H.264 코덱, 50MB 이하를 권장합니다. 그보다 크면 Vimeo/YouTube 링크가 빠르고 안정적입니다.
- `poster` 는 재생 전 보이는 썸네일 이미지입니다.
- 현재 `showreel.mp4` 는 작업 이미지로 만든 **임시 샘플 영상**입니다.

---

## 4. 새 작품(프로젝트) 추가

1. `public/images/projects/project-09/` 폴더를 만들고 작업 이미지를 넣습니다.
2. `public/images/posters/project-09.jpg` 포스터를 넣습니다.
3. `data/site.ts` 의 `projects` 목록 맨 끝(마지막 `];` 바로 위)에 아래 블록을 복사해 붙여넣습니다.

```ts
  {
    id: "project-09",                    // 주소가 됩니다: /matte-paint/project-09
    title: "작품 제목",
    year: "2026",
    poster: "/images/posters/project-09.jpg",
    cover: "/images/projects/project-09/shot-01-after.jpg",  // 홈 SELECTED WORKS 썸네일
    role: "Digital Matte Painter",
    scope: ["Environment Matte Painting", "Set Extension"],
    description: "작품 설명",
    software: ["Photoshop", "Nuke"],
    credits: [{ label: "VFX Studio", value: "스튜디오 이름" }],
    featured: false,                     // true 면 홈 SELECTED WORKS 에 표시 (최대 4개)
    order: 9,                            // 작은 숫자가 앞에 표시
    shots: [
      shot("project-09", 1, "샷 제목", "샷 설명"),
      shot("project-09", 2, "샷 제목", "샷 설명"),
      shot("project-09", 3, "BEFORE 없는 샷", "설명", false),
    ],
  },
```

저장하면 MATTE PAINT 페이지에 포스터가 생기고, 상세 페이지와 이전/다음 이동이 **자동으로** 만들어집니다.

## 5. 기존 작품에 작업 이미지 추가

해당 프로젝트의 `shots: [ ... ]` 안에 한 줄을 추가합니다.

```ts
shot("project-03", 5, "샷 제목", "샷 설명"),
```
→ `public/images/projects/project-03/shot-05-before.jpg` 와 `shot-05-after.jpg` 를 자동으로 찾습니다.
파일명이 규칙과 다르면 `shot()` 대신 직접 적을 수도 있습니다:
```ts
{ id: "shot-05", title: "제목", before: "/images/.../a.jpg", after: "/images/.../b.jpg", description: "", order: 5 },
```

## 6. 콘셉트 아트 추가

`public/images/concept/` 에 이미지를 넣고 `concepts` 목록에 한 줄 추가합니다.
```ts
{ id: "concept-07", title: "제목", category: "Environment Concept", image: "/images/concept/concept-07.jpg", description: "", featured: false, order: 7 },
```
가로/세로 어떤 비율이든 원본 그대로 Masonry 그리드에 배치됩니다. `featured: true` 4개까지 홈에 표시됩니다.

## 7. 이름 · 이메일 · SNS

`data/site.ts` 맨 위 `site` 에서 `artistName`, `email`, `social` 을 수정합니다.
배포 후에는 `siteUrl` 을 실제 주소로 바꿔야 링크 공유(Open Graph) 미리보기가 정확해집니다.

---

## 8. 웹사이트 배포 (Vercel, 무료)

가장 쉬운 방법은 GitHub + Vercel 입니다.

1. [github.com](https://github.com) 가입 → 오른쪽 위 **+ → New repository** → 이름 입력 → Create.
2. 만들어진 저장소 페이지에서 **uploading an existing file** 을 눌러 이 폴더의 파일을 전부 끌어다 놓고 **Commit changes**.
   (`node_modules`, `.next` 폴더는 올리지 않습니다.)
3. [vercel.com](https://vercel.com) 에 GitHub 계정으로 로그인 → **Add New… → Project** → 방금 만든 저장소 **Import** → 설정은 그대로 두고 **Deploy**.
4. 1~2분 뒤 `https://프로젝트이름.vercel.app` 주소가 생깁니다.
5. 이후에는 GitHub 에서 파일을 수정·업로드할 때마다 Vercel 이 자동으로 다시 배포합니다.

**개인 도메인 연결:** Vercel 프로젝트 → Settings → Domains → 도메인 입력 후 안내대로 DNS 설정.

**배포 전 확인:** 내 컴퓨터에서 `npm run build` 가 오류 없이 끝나면 Vercel 에서도 정상 배포됩니다.

---

## 9. 키보드 조작 (Before & After 뷰어)

| 키 | 동작 |
|---|---|
| ← / → | 이전·다음 작업 이미지 (슬라이더에 포커스가 있을 땐 슬라이더 이동) |
| Shift + ← / → | 슬라이더 10% 이동 |
| B / C / A | BEFORE 단독 / COMPARE / AFTER 단독 |
| F | 전체 화면 |
| ESC | 닫기 |

OS 의 "동작 줄이기(Reduce motion)" 설정을 켜면 애니메이션이 최소화됩니다.

## 10. 플레이스홀더 목록 (교체 필요)

- `ARTIST NAME`, `hello@example.com`, SNS 링크
- 작품명 `PROJECT 01~08`, 연도 `20XX`, `STUDIO NAME`, 작품 설명
- 소프트웨어 `Photoshop, Nuke` (예시 값)
- 포스터 8장 (작업 이미지로 만든 임시 포스터)
- 콘셉트 이미지 6장 (실제 콘셉트 아트가 아닌 작업 이미지 임시 사용)
- 쇼릴 영상 (작업 이미지로 만든 임시 영상)
- 샷 제목·설명은 이미지에서 보이는 작업 내용을 바탕으로 임시 작성한 영문입니다. 실제 내용으로 수정하세요.
- 작품 묶음(어떤 샷이 어느 프로젝트인지)은 이미지 분위기로 추정해 나눈 것입니다.

폰트: Inter / Inter Tight (SIL Open Font License, `public/fonts/OFL-LICENSE.txt`).
