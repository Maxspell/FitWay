# Google AdSense Approval Roadmap («Бесполезный контент / Low Value Content»)

> **Цель**: Успешно пройти модерацию в Google AdSense и снять блокировку «Бесполезный контент / Low value content».  
> **Старт проекта**: 20 мая 2026 г.  
> **Текущий статус**: В процессе выполнения (Фазы 1, 2 и 3 закрыты; Фаза 4 — разгон трафика по тактическому плану).  
> **Связанные документы базы знаний**: [[frontend/editorial-policy]], [[frontend/authors-system]], [[frontend/seo]], [[frontend/performance-third-party-scripts]], [[frontend/fitness-calculators-pseo]], [[frontend/navigation-mega-menu]]

---

## 📊 Прогресс выполнения

```
[████████████████░░░░] 82% Завершено (14 из 17 ключевых задач закрыто)
```

---

## Фаза 1: Устранение критических триггеров «недоделанного сайта» (P0 — Critical)
*Критерии, по которым боты и модераторы AdSense мгновенно отклоняют заявку как "Under Construction" или "Template Site".*

- [x] **Устранение пустых ссылок-заглушек в футере (`href="#"`)**  
  *Результат*: В `Footer.tsx` добавлены реальные адреса официальных аккаунтов FitWay: Facebook (`fitway.best`), Instagram (`fitway.best`), Twitter/X (`fitway_best`).
- [x] **Создание страницы Редакционных стандартов (`/editorial-policy`)**  
  *Результат*: Разработана страница `frontend/src/app/editorial-policy/page.tsx` с регламентом 4-этапной проверки контента, ссылками на научные стандарты (PubMed, ISSN, ACSM), презентацией команды экспертов и политикой исправлений. Ссылка выведена в футер («Legal & Trust») и добавлена в `sitemap.ts`.
- [x] **Внедрение системы экспертного рецензирования (Peer Review) в UI**  
  *Результат*: Создан компонент `ReviewedByBox.tsx` с разделением на `Medically Reviewed` (питание/добавки) и `Scientifically Reviewed` (тренировки). В `blog/[slug]/page.tsx` добавлены бейдж рецензента в hero-блоке, карточка проверки перед автором и Schema.org `reviewedBy`.
- [x] **Проверка обязательных юридических и технических страниц**  
  *Результат*: Проверены и обновлены до стандартов Google AdSense `Privacy Policy` (добавлено раскрытие cookies, DoubleClick, third-party ad networks, ссылки на opt-out AboutAds/NAI/YourOnlineChoices, права GDPR/CCPA, canonical и контакты support@fitway.best), `Terms of Service` с медицинским дисклеймером, форма `Contact Us`, валидный `ads.txt` (`pub-8295879566072893`), `robots.txt` и `sitemap.xml`. Подробности в [[frontend/adsense-privacy-policy-compliance]].
- [x] **Очистка сигналов доверия (Trust Signals) и легитимизация контактов**  
  *Результат*: Устранены фиктивные адрес (`456 Wellness Ave`) и телефон (`+1 603`). Добавлен рабочий Catch-all Mail Redirect, внедрена кликабельная доменная почта `support@fitway.best` (в футере и на странице контактов), регламент ответа до 24 часов и очищенная разметка Schema.org `ContactPoint`. Подробности в [[frontend/trust-signals-contacts]].

---

## Фаза 2: Наращивание базы контента и глубины (Борьба с Thin Content)
*Главная причина вердикта «Бесполезный контент»: на сайте всего ~13 статей блога, что для фитнес-портала расценивается как недостаточный объем.*

- [x] **Расширение библиотеки статей блога (28 статей, 54 страницы в индексе GSC)**  
  *Результат*: Библиотека блога расширена до 28 объемных статей. С учетом программ тренировок, категорий и калькуляторов в Google Search Console успешно проиндексировано 54 страницы. Минимально необходимый объем контента для снятия подозрения в «Under Construction / Low Value Content» достигнут.
- [x] **Увеличение глубины материалов (1200–1800+ слов)**  
  *Результат*: В статьях существенно увеличена глубина проработки темы (пошаговые руководства, таблицы, расчеты, FAQ). Устранен риск вердикта «Thin Content».
- [x] **Исходящие ссылки на научные первоисточники (Evidence-Based)**  
  *Результат*: В контент внедрены прямые исходящие ссылки на авторитетные научные первоисточники (PubMed, NIH, ISSN и др.), что подтверждает тезисы и усиливает сигналы E-E-A-T для YMYL-тематики.

---

## Фаза 3: E-E-A-T и связывание данных в Strapi
*Демонстрация реальной экспертизы в категории YMYL (Your Money or Your Life).*

- [x] **Назначение рецензентов (`reviewedBy`) в Strapi для всех статей**  
  *Результат*: Настроена перекрёстная проверка, для опубликованных постов в Strapi проставлены рецензенты (`reviewedBy`) с выводом в UI карточки `ReviewedByBox` и Schema.org.
- [x] **Усиление профилей авторов на `/authors/[slug]`**  
  *Результат*: В профили авторов добавлены ссылки на подтвержденные социальные сети и профессиональные профили, био и специализации.

---

## Фаза 4: Органический трафик и разгон поведенческих метрик
*AdSense строго оценивает наличие реальной аудитории и активность пользователей. Задача фазы — довести показатели сайта от первых зацепок в поиске до устойчивого органического и реферального трафика.*

### 4.1. Базовый статус индексации
- [x] **Индексация всех новых страниц в Google Search Console**  
  *Результат*: 54 страницы успешно проиндексированы в GSC. Наблюдается устойчивая динамика показов в поиске (1,69 тыс. показов за 3 месяца с ростом до 40–60 показов в день, средняя позиция 27.5).

### 4.2. Тактический план роста органического трафика
- [x] **Сбор «низковисящих плодов» (Low-Hanging Fruits из GSC)**  
  *Результат*: Настроена прямая синхронизация с Google Search Console API через сервисный аккаунт (`scripts/gsc_client.py`), кэш запросов выгружен в `brain/data/gsc-latest.json` ([[frontend/gsc-api-integration]]). Выявлена и ликвидирована каннибализация запросов по прогрессивной перегрузке: статья `progressive-overload-training-principle...` переориентирована на узкий интент *«Progressive Overload with Dumbbells»* с доказательной базой PubMed (PMID: 36199287, 33671664). Подробно: [[frontend/gsc-crawled-not-indexed-resolution]].
- [ ] **Снайперская контентная стратегия: Long-Tail и «VS» темы**  
  *Действие*: Отказаться от высококонкурентных широких тем. Писать 1–2 статьи в неделю исключительно по низкоконкурентным узким запросам:
  - Сравнения («A vs B»): *Mifflin-St Jeor vs Harris-Benedict*, *RDL vs Conventional Deadlift*, формы креатина.
  - Узкие прикладные проблемы и страхи: *Calorie deficit without losing strength*, *Weight gain in 500 kcal deficit first week*.
- [x] **Интерактивные инструменты и посадочные страницы калькуляторов (pSEO)**  
  *Результат*: Развернута архитектура Hub & Spoke для инструментов:
  - Основной хаб `/tools` укреплен (добавлен каталог 5 калькуляторов, 4-этапная методология, разметка `ItemList` и сохранена оригинальная микроразметка для защиты позиций).
  - Создано 5 отдельных посадочных страниц с глубокими руководствами (800–1200 слов, формулы, таблицы, PubMed): `/tools/bmi-calculator`, `/tools/calorie-calculator`, `/tools/macro-calculator`, `/tools/one-rep-max-calculator`, `/tools/ideal-weight-calculator`.
  - Внедрены интерактивные виджеты (Macro, 1RM, Ideal Weight, BMI, Calorie), микроразметка `SoftwareApplication`, `FAQPage`, хлебные крошки `BreadcrumbList` и блоки перелинковки `RelatedCalculators`.
  - Все страницы синхронизированы в `sitemap.ts`, HTML-карте (`/sitemap`) и `llms.txt`.
- [x] **Внутренняя кольцевая перелинковка (Topic Clusters & Anchor Matrix)**  
  *Результат*: Создан мастер-реестр `internal-links.md` ([[frontend/ai-agents-skills-architecture]]). Развернута кольцевая перелинковка между лидером трафика `hypertrophy-training-guide...`, непроиндексированными статьями `what-eat-after-workout...`, `lose-weight-without-losing-muscle`, хабами категорий блога (Nutrition, Muscle Building, Training, Motivation) и калькуляторами `/tools/*` ([[frontend/gsc-crawled-not-indexed-resolution]]).
- [ ] **Белый посев контента для первичного реферального трафика (Reddit, Quora, сообщества)**  
  *Действие*: Публиковать развернутые экспертные ответы на вопросы пользователей в профильных ветках (r/fitness, r/loseit, Quora) со ссылкой на научные расчеты и материалы FitWay. Цель — привлечь 10–20 целевых живых посетителей в день и дать поисковику поведенческий сигнал доверия.

### 4.3. Критерий перехода к подаче заявки (Gatekeeper)
- [ ] **Достижение планки трафика: от 15–30+ органических кликов в день**  
  *Критерий*: Показы в поиске пробивают уровень 150–250+ в день, клики выходят на стабильные 15–30 в день, среднее время на странице от 1.5–2 минут. Только после этого переходить к Фазе 5.

### 4.4. Click-Growth Action Plan (0.5 → 15–30+ Daily Clicks, Audited 2026-11-25)
*Sub-plan added following the 2026-11-25 GSC + GA4 dual-source audit ([[frontend/gsc-api-integration]], [[frontend/ga4-api-integration]]). Search impressions reached 182.0/day (2,238 over 28d; peak 255/day) and 9/9 inspected articles passed indexation, so the primary bottleneck shifted from crawl/indexation to CTR, sitemap completeness, and GA4 dwell-time quality.*

#### P0: Quick Technical & CTR Wins (Days 1–3 | Target: 3.5–6.5 clicks/day)
- [x] **Fix Strapi pagination limit in `frontend/src/app/sitemap.ts` and `blog/category/[slug]/page.tsx`**: Added `&pagination[pageSize]=250` to all Strapi fetches (`/api/posts`, `/api/workouts`, `/api/authors`, `/api/categories`) in `sitemap.ts` (refactored via shared `fetchStrapiEntries` helper) and `getPostsByCategory`. Deployed to VPS (`sitemap.xml` confirmed at 33/33 blog posts) and submitted all 8 restored URLs via `scripts/indexing/index.js` (8/8 `URL_UPDATED` accepted, [[frontend/google-indexing-api]]).
- [x] **Eliminate double `<title>` suffixes in dynamic routes**: Removed `| Blog` in `frontend/src/app/blog/[slug]/page.tsx` and `| Premium Fitness Workout` in `frontend/src/app/workouts/[slug]/page.tsx` so `layout.tsx` (`%s | FitWay`) outputs clean, non-truncated SERP titles.
- [x] **Resolve Mobility cluster cannibalization & rewrite Top-10 snippets** *(both workout and blog post updated in production Strapi 2026-11-25)*:
  - `/workouts/beginner-flexibility-mobility-routine-home` (`id=59`): title shortened to `Beginner Stretching at Home: 8 Mobility Drills (30 Min)` (55 chars -> 64 with `| FitWay`) and meta description compressed from 234 to 158 chars.
  - `/blog/mobility-training-flexibility-workout-plan` (`id=158`): title updated to `Mobility Drills Workout Plan: How to Do Them Correctly` (54 chars), excerpt set to 155 chars, and added `### How to Do Mobility Drills Correctly (5 Form Rules)` with link to `/workouts/beginner-flexibility-mobility-routine-home`.
- [x] **Shorten CTR-leader blog title**: Trimmed `/blog/bodyweight-training-vs-weight-training-muscle` (`id=159`, updated 2026-11-25) to `Bodyweight vs Weight Training for Muscle (2026 Guide)` (53 chars -> 62 with `| FitWay`) so `(2026 Guide)` is not truncated in SERP.
- [x] **Add `FAQPage` JSON-LD & complete `BlogPosting` schema in `blog/[slug]/page.tsx`**: Implemented `extractFaqItemsFromMarkdown()` parser generating `FAQPage` nodes from `## Frequently Asked Questions` / `## FAQ` blocks, and upgraded `BlogPosting` into an `@graph` with `dateModified` (`updatedAt`), `mainEntityOfPage`, and `publisher` (`#organization`) ([[frontend/seo]]).

#### P1: Striking Distance Push (Pos 8–30), Internal Linking & GA4 Zombie Fix (Weeks 1–2 | Target: 10–16 clicks/day)
- [x] **Push `/tools/ideal-weight-calculator` (frontend guide & FAQ complete; inbound links added in Strapi posts)**: Added `## How to Calculate Ideal Body Weight (Step-by-Step Formula Guide)` with worked examples (`5'10"`, `5'4"`, `5'7"`, `6'0"`), FAQ #7 covering the `IBW formula`, and inbound contextual links from `calorie-deficit-how-to-calculate`, `lose-belly-fat-what-actually-works`, and `hypertrophy-training-guide-building-muscle-size`.
- [x] **Upgrade 5 rising Striking Distance articles** *(all 5 updated in production Strapi on 2026-11-25)*:
  - `/blog/calorie-deficit-how-to-calculate` (`id=160`): title shortened to `How to Calculate a Calorie Deficit for Weight Loss` (50 chars), excerpt updated (151 chars), replaced `/tools` link with `/tools/calorie-calculator` + intro CTA + `/tools/ideal-weight-calculator`, and added `## How to Get Into a Calorie Deficit Safely`.
  - `/blog/lose-belly-fat-what-actually-works` (`id=161`): title tightened to `How to Lose Belly Fat: Science-Backed Guide (2026)` (50 chars), added `### Subcutaneous Belly Fat vs Visceral Fat Loss Timelines` with links to `/tools/ideal-weight-calculator`, `/blog/calorie-deficit-how-to-calculate`, and `/blog/truth-about-cardio-and-fat-loss`.
  - `/blog/progressive-overload-training-principle-muscle-growth` (`id=162`): title trimmed to `Progressive Overload with Dumbbells: Build More Muscle` (54 chars), injected `overload training` into intro and `### Applying Overload Training Without Heavier Dumbbells`, and linked to `upper-lower-split-routine-hypertrophy-guide` and `best-compound-exercises-muscle-growth`.
  - `/blog/upper-lower-split-routine-hypertrophy-guide` (`id=163`): title trimmed to `4-Day Upper Lower Split: Muscle & Strength Routine` (50 chars) and linked to `hypertrophy-training-guide-building-muscle-size`, `push-pull-legs-routine-hypertrophy-guide`, `best-compound-exercises-muscle-growth`, and `progressive-overload-training-principle-muscle-growth`.
  - `/blog/hypertrophy-training-guide-building-muscle-size` (`id=164`): title tightened to `Hypertrophy Training: Complete Guide to Muscle Growth` (53 chars), added 45-word `### How Do You Train for Hypertrophy?` Featured Snippet block + links to `upper-lower-split-routine-hypertrophy-guide`, `best-compound-exercises-muscle-growth`, and `/tools/ideal-weight-calculator`.
- [x] **Eliminate GA4 zombie-page risk on category hubs & low-dwell pages** *(complete 2026-11-25)*: Added above-the-fold "Quick Start & Key Takeaways" panel in `blog/category/[slug]/page.tsx`, `## Quick Pre-Workout Fueling Summary` + tightened 50-char title on `/blog/best-pre-workout-meal-eat-before-training` (`id=165`), and `Quick Session Snapshot` + shortened 51-char title / 156-char description on `/workouts/beginner-hiit-workout-home-dumbbells-resistance-bands` (`id=60`).
- [x] **Brand consolidation on `/` and `/about`**: Fixed missing space before `<br />with AI Precision` in homepage `<h1>` (`HeroContent.tsx`), removed redundant title pipe in `/about` (`About FitWay: AI Fitness & Nutrition Experts`), fixed `h1 -> h2 -> h3` heading hierarchy, and added prominent above-the-fold CTAs on `/about` linking to `/workouts`, `/tools`, and `/`.

#### P2: Long-Tail Sniper Content, pSEO & Referral Scaling (Weeks 2–4 | Target: 15–30+ clicks/day)
- [ ] **Publish 2 Long-Tail/VS articles + 1 workout per week (de-duplicated against `existing-posts.md` / `existing-workouts.md`)**:
  - ~~*Mifflin-St Jeor vs Harris-Benedict: Which Calorie Formula Is More Accurate?*~~ *(published 2026-11-26, indexed `PASS` — 22 imp, pos 20.7)*
  - ~~*Why You Gain Weight in the First Week of a Calorie Deficit (Water & Glycogen Science)*~~ *(published 2026-11-28, indexed `PASS` — 40 imp, pos 9.8)*
  - ~~*Ankle Mobility Drills for Deeper Squats: 5-Minute Pre-Lift Routine*~~ *(published 2026-11-28 as "Ankle Mobility Drills for Deeper Squats (5-Min Plan)", indexed `PASS` — 10 imp, pos 29.0)*
  - ~~*Romanian Deadlift (RDL) vs Conventional Deadlift: Muscles Worked & Which to Choose*~~ *(published 2026-12-03 as "Romanian Deadlift vs Conventional: Key Differences", submitted to Indexing API)*
  - ~~*Creatine Monohydrate vs Creatine HCL: Absorption, Bloating & Cost Comparison*~~ *(published 2026-12-03 as "Creatine Monohydrate vs HCL: Absorption & Bloating", submitted to Indexing API)*
  - ~~Workout: *15-Minute Desk Worker Mobility & Lower Back Relief Routine* (no equipment)~~ *(published 2026-11-27, indexed `PASS`)*
- [x] **Expand pSEO long-tail blocks on `/tools/one-rep-max-calculator` and `/tools/macro-calculator`**: Added `1RM Percentage Chart (50% to 95% Load Reference)` (with links to `/workouts/advanced-powerlifting-workout-maximum-strength-gym` and `/blog/best-compound-exercises-muscle-growth`) and `Goal-Specific Macro Split Presets (Cut, Recomp & Lean Bulk)` (with link to `/blog/high-protein-meal-prep-muscle-growth-fat-loss`) ([[frontend/fitness-calculators-pseo]]).
- [ ] **Scale Pinterest & niche community seeding**: Publish 3–5 infographic pins/week (confirmed 100% GA4 engagement on `pinterest.com / referral`) linking to calculators and hubs, plus 3–4 helpful responses/week on `r/fitness`, `r/loseit`, and `r/flexibility` to grow Tier-1 share toward >= 40%.

#### KPI Milestones to AdSense Gatekeeper
| Stage | Timeline | Impressions/day | Target CTR | Organic Clicks/day | Quality Criteria (GA4 & Tech) |
|---|---|---:|---:|---:|---|
| Baseline | 2026-11-25 | 182 (peak 255) | 0.58% | 0.5 | 1 zombie page, 8 posts missing from `sitemap.xml` |
| **Week-1 Check** | **2026-12-03 (actual)** | **530.5 (peak 1,170; Tier-1 144/d)** | **0.19%** | **0.1** | **2 zombie pages (`/blog/category/lifestyle`, `calorie-deficit`), 33+ posts in `sitemap.xml`, 4 older URLs unindexed, Tier-1 27.78%** |
| **Week-2 Check** | **2026-12-14 (actual)** | **290.9 (28d: 11,230; 7d Tier-1: 55.5%)** | **0.11%** | **0.4** | **0 zombie pages (`calorie-deficit` 22.0s), 2 Dec-3 VS posts & 4/4 sampled Dec-5 tools indexed, GA4 Tier-1 39.39%, 4 older URLs still unindexed** |
| P0 | Days 1–3 | 220–300 | 1.8–2.5% | 3.5–6.5 | 33/33 posts in `sitemap.xml`, `<title>` <= 62 chars, `FAQPage` JSON-LD |
| P1 | Weeks 1–2 | 350–550 | 2.5–3.2% | 10–16 | 0 zombie pages (category dwell > 25s), Tier-1 > 35% |
| P2 (Gatekeeper) | Weeks 2–4 | 600–1,000+ | 2.5–3.5% | 15–30+ | 7-day sustained >= 15–30 clicks/day, 0 zombie, Tier-1 >= 40% |

---

## Фаза 5: Финальный чеклист перед повторной отправкой заявки
*Техническая готовность перед нажатием кнопки «Request review» в кабинете AdSense.*

- [x] **Раскомментировать скрипт Google AdSense в `layout.tsx`**  
  *Результат (2026-12-28)*: Тег `<Script>` с `adsbygoogle.js` (`strategy="afterInteractive"`, `crossOrigin="anonymous"`) раскомментирован в `frontend/src/app/layout.tsx` (завершение деплоя — после `git push origin main`).
- [x] **Проверить отдачу `ads.txt` и метатега `google-adsense-account`**  
  *Результат (2026-12-28)*: `https://fitway.best/ads.txt` отдаётся напрямую со статусом `HTTP/2 200` (`google.com, pub-8295879566072893, DIRECT, f08c47fec0942fa0`), метатег `<meta name="google-adsense-account" content="ca-pub-8295879566072893"/>` присутствует в HTML. Все юридические/трастовые страницы (`/editorial-policy`, `/privacy-policy`, `/terms-of-service`, `/contact`, `/about`, `/tools`) возвращают `HTTP 200`.
- [ ] **Финальный аудит мобильной версии (Google PageSpeed / Core Web Vitals)**  
  *Действие*: После деплоя с активным `adsbygoogle.js` убедиться, что CLS < 0.1, LCP < 2.5s, нет ошибок в консоли и горизонтального скролла на мобильных устройствах.
- [ ] **Отправка заявки на пересмотр в панели Google AdSense**  
  *Дата отправки*: `[Заполнить при отправке]`  
  *Результат*: `[В ожидании / Одобрено]`

---

## 📝 Журнал изменений статуса плана
- **2026-12-14 (Bi-Weekly GSC + GA4 Comparative Audit vs 2026-12-03 Baseline)**: GSC 28d impressions grew **+78.6%** (`6,288` → `11,230`) and 28d avg position improved from `24.2` to `18.7`, while 7d click velocity quadrupled (`0.1` → `0.4/day`, `3` clicks in 7d; AdSense Gatekeeper remains `WAITING (0.4/15 daily clicks target)`). 7d impressions normalized from `530.5/day` (Nov 29–Dec 3 mobility test spike peaking at `1,327` on Dec 2) to `290.9/day` (`2,327` over 8d), with **7d Tier-1 impression share jumping to `55.5%`** (`1,164/2,097`; USA `805`, GBR `161`, CAN `112`, AUS `74`). URL Inspection confirmed **6/6 newly launched URLs** (`romanian-deadlift-vs-conventional-deadlift` `96` imp, `creatine-monohydrate-vs-creatine-hcl` `46` imp, and all 4 sampled Dec 5 calculators: `body-fat-calculator`, `protein-intake-calculator`, `calorie-deficit-calculator`, `lean-bulk-calorie-calculator` `83` imp) are `PASS` (`Submitted and indexed`), while `intermediate-dumbbell-muscle-builder-upper-body-hypertrophy` moved from `URL is unknown to Google` to `Discovered - currently not indexed` (`best-exercises-build-stronger-back`, `best-full-body-workout-beginners-home` remain `URL is unknown to Google`; `creatine-benefits-dosage-who-should-take` remains `Crawled - currently not indexed`). In GA4, `zombie_pages_count` dropped **from `2` to `0`** (`/blog/calorie-deficit-how-to-calculate` recrawled Dec 9 and dwell time doubled `10.7s` → `22.0s`; `/blog/category/lifestyle` exited zombie list), active users grew **+22.6%** (`53` → `65`), and **Tier-1 traffic share surged from `27.78%` to `39.39%`** (just shy of the `>= 40%` target), though 28d engagement rate dipped (`57.29%` → `45.83%`) and Pinterest/AI search still contributed minimal referral traffic (`2` Pinterest sessions, `0` AI referrals).
- **2026-12-03 (Weekly GSC + GA4 Comparative Audit vs 2026-11-25 Baseline)**: GSC 28d impressions surged +181.0% (2,238 → 6,288) and 7d velocity jumped +191.5% (182.0 → 530.5/day, hitting 1,170 on Dec 1 at avg pos 8.5), while Tier-1 7d impressions doubled (+99.2%, 506 → 1,008; USA 318 → 638). All 3 new Nov 26–28 blog posts (`mifflin-st-jeor-vs-harris-benedict`, `gain-weight-first-week-calorie-deficit`, `ankle-mobility-drills-deeper-squats`) and both new mobility workouts passed indexation and began generating impressions (`gain-weight` at pos 9.8), while `/tools/ideal-weight-calculator` jumped 6.4x (64 → 412 imp/7d). However, clicks remain stalled (`0.1/day` 7d, `12` in 28d; AdSense Gatekeeper `WAITING`) because: (1) 2,553 of the 7d mobility impressions on `/blog/mobility-training-flexibility-workout-plan` came heavily from Brazil/non-Tier-1 SERP queries (`1,429` BRA imp) with 0 clicks alongside USA Page-1 impressions (`233` imp, pos `8.8`); (2) several Nov 25 title rewrites (`bodyweight-training-vs-weight-training-muscle` last crawled Oct 15, `calorie-deficit-how-to-calculate` Nov 19) have not been recrawled; (3) 4 older URLs remain unindexed (`best-exercises-build-stronger-back`, `best-full-body-workout-beginners-home`, `intermediate-dumbbell-muscle-builder-upper-body-hypertrophy` = `URL is unknown to Google`; `creatine-benefits-dosage-who-should-take` = `Crawled - currently not indexed`). GA4 engagement rose from 45.45% to 57.29% (avg session 13m 53s; 7d engagement 65.38%), but 28d Tier-1 share sits at 27.78%, `zombie_pages_count` rose to 2 (`/blog/category/lifestyle` 14.7s; `/blog/calorie-deficit-how-to-calculate` 10.7s with 0% bounce), and Pinterest pins #6–#10 / AI search show 0 new referral sessions in the latest 7d.
- **2026-11-25 (GSC + GA4 Dual Audit & Click-Growth Sub-Plan 4.4)**: Completed comparative GSC/GA4 audit and URL Inspection check. GSC 28d impressions doubled to 2,238 (+98.9%) with 7d velocity jumping to 182.0 impressions/day (peak 255/day, hitting Phase 4 impression target), while 9/9 inspected articles passed `Submitted and indexed` (clearing the Nov 18 "Crawled - currently not indexed" backlog). AdSense Gatekeeper remains `WAITING (0.5/15 daily clicks target)` due to 3 technical/SEO bottlenecks discovered by `seo-adsense-architect`: `sitemap.ts` Strapi default 25-item cap dropping 8 published posts, double `<title>` suffixes (`| Blog | FitWay`, `| Premium Fitness Workout | FitWay`) truncating Top-10 Tier-1 snippets, and category hub below-the-fold layout causing 1 GA4 zombie page (`/blog/category/lifestyle`, 14.0s dwell). Added prioritized P0/P1/P2 Click-Growth Action Plan as Section 4.4.
- **2026-11-18 (GSC Аудит: Взрыв показов +84% и новые кластеры в Striking Distance)**: Проведен сравнительный аудит данных Google Search Console API. Зафиксирован всплеск 7-дневной скорости показов с 31.0 до 57.1 в день (+84.2%, пик 109 показов 16.11). Сформировался мощный новый кластер `stretching for beginners` (позиция 11.4, 19 показов), зафиксирован перехват запроса `stylecraze ideal weight` (позиция 10.0), бренд `fitway` вырос до позиции 14.3, а страницы авторов `/authors/sarah-johnson` и `/authors/mike-chen` вошли в ТОП-10 выдачи (позиции 8.1 и 9.1). Статус гейткипера AdSense: `WAITING (0.5/15 daily clicks)` — заявка не отправляется до перехода показов позиций 10-15 в стабильные клики.
- **2026-11-09 (GSC API, перелинковка и деканнибализация)**: Подключен прямой API Google Search Console через сервисный аккаунт (`scripts/gsc_client.py`), кэш аналитики интегрирован в `brain/data/gsc-latest.json` ([[frontend/gsc-api-integration]]). Проведена диагностика 15 непроиндексированных URL: ликвидирована каннибализация по запросу Progressive Overload (статья переориентирована на Dumbbell Progressive Overload с доказательной базой PubMed), сгенерированы глубокие SEO-хабы категорий блога (Nutrition, Muscle Building, Training, Motivation), развернута кольцевая перелинковка со статьи-лидера трафика `hypertrophy-training-guide...` на периферийные материалы ([[frontend/gsc-crawled-not-indexed-resolution]]). Закрыты пункты 4.2 по сбору низковисящих плодов и перелинковке (общий прогресс плана достиг 82%).
- **2026-11-06 (pSEO калькуляторы)**: Запущена кластерная архитектура Hub & Spoke для калькуляторов. Создано 5 посадочных страниц (`/tools/bmi-calculator`, `/tools/calorie-calculator`, `/tools/macro-calculator`, `/tools/one-rep-max-calculator`, `/tools/ideal-weight-calculator`) с интерактивными компонентами, микроразметкой `SoftwareApplication`, `FAQPage`, хлебными крошками и глубокими экспертными статьями. Хаб `/tools` укреплен новой методологией и разметкой `ItemList`.
- **2026-11-06 (стратегия трафика)**: В Фазу 4 интегрирован тактический план разгона органического трафика (Low-Hanging Fruits из GSC, Long-Tail/VS темы, калькуляторы pSEO, внутренняя перелинковка и посев на Reddit/Quora) с таргетом 15–30 кликов/день перед подачей заявки.
- **2026-11-06 (E-E-A-T и GSC)**: Закрыта Фаза 3 (рецензенты `reviewedBy` и соцсети авторов в Strapi). В Фазе 4 закрыта индексация (54 страницы в GSC, 1.69k показов). Пункт по трафику зафиксирован на этапе ожидания роста: 21 клик за 3 месяца — отличный старт для выхода из песочницы, но подавать заявку в AdSense сейчас рискованно до достижения стабильного ежедневного трафика.
- **2026-11-06**: Полностью закрыта Фаза 2 (Борьба с Thin Content): в блоге опубликовано 28 глубоких материалов с исходящими научными ссылками (PubMed/NIH), в Google Search Console проиндексировано 54 страницы сайта. Следующий фокус — E-E-A-T связки авторов и рецензентов в Strapi (Фаза 3) и мониторинг динамики органического трафика (Фаза 4).
- **2026-09-17**: Создан дорожный план. Зафиксировано выполнение Фазы 1 (соцсети в футере, страница Editorial Policy, система рецензирования ReviewedByBox). Следующий приоритет — увеличение количества статей блога в Strapi и перекрёстная простановка связей авторов/рецензентов.
