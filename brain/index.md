# FitWay Knowledge Base Index

> **Language Policy**: All files, updates, activity logs (`brain/log.md`), and new entries in this knowledge base must be written strictly in **English**.

## 🎯 Roadmaps & Strategy
- [[roadmap/adsense-approval-plan]] — Пошаговый план прохождения модерации Google AdSense («Бесполезный контент / Low value content») с интерактивным чеклистом.
- [[.agents/agents/seo-adsense-architect]] — Манифест AI-агента (Principal SEO Strategist & Technical Web Architect) для модерации Google AdSense, pSEO и максимизации RPM.
- [[.agents/agents/senior-backend-architect]] — Senior Backend Architect & Strapi 5 Engineer manifest (Strapi v5.9.0 collections, Document Service API, permissions, Route Handlers, PM2 build safety).
- [[.agents/agents/senior-frontend-engineer]] — Senior Frontend Engineer manifest (Next.js 14 App Router, TypeScript, ISR, Service Layer, Technical SEO/Schema.org, hydration & CWV).
- [[.agents/agents/senior-ux-ui-designer]] — Senior UX/UI Designer & Design System Architect manifest (dark editorial palette, WCAG AA/AAA contrast, zero-CLS layouts, dwell-time UX).
- [[.agents/agents/senior-qa-engineer]] — Senior QA Engineer & Test Automation Specialist manifest (E2E/regression testing, Strapi 5 & Route Handler API contracts, calculator math edge cases, SEO/Schema.org/canonical checks, hydration & WCAG AA verification).
- [[.agents/agents/smm-growth-strategist]] — Health & Fitness Social Media Growth Strategist & Visual SEO Content Manager manifest (Pinterest-first visual search SEO, YouTube Shorts + Reels/TikTok cross-posting, X/Twitter threads, white-hat Reddit seeding, and Tier-1 referral traffic to `fitway.best`).
- [[data/gsc-latest.json]] — Свежий кэш поисковой аналитики Google Search Console (клики, показы, CTR, низковисящие плоды), генерируемый `scripts/gsc_client.py`.
- [[data/ga4-latest.json]] — Свежий кэш пользовательской аналитики Google Analytics 4 (активные пользователи, время на сайте, zombie-страницы, трафик из AI-поисковиков), генерируемый `scripts/ga4_client.py`.

## 🏗️ Architecture
- [[architecture/overview]]
- [[frontend/data-fetching-pattern]] — Service + UI Component extraction pattern for Next.js App Router.

## 🛠️ Backend (Strapi v5)
- [[backend/strapi-v5-collections]] — How to create collections and handle API Token permissions.
- [[backend/strapi-content-types]] — Core content types, collections, and fitness components in Strapi v5.

## 🎨 Frontend
- [[frontend/workout-expert-tips]] — Архитектура блока тренерских подсказок (Expert Tips & Common Mistakes): компонент Strapi 5, Service populate, парсер с fallback на категории и синхронизация с AI Skill.
- [[frontend/agentic-web-llms-txt]] — Подготовка сайта для AI-агентов (Agentic Browsing, Google Lighthouse) и спецификация `llms.txt`.
- [[frontend/accessibility-wcag-fixes]] — Доступность (a11y/WCAG AA): контрастность кнопок (#C25700) и плейсхолдеров в тёмной теме (#D1D5DB / text-gray-300), иерархия заголовков (h1-h2-h3).
- [[frontend/image-delivery-optimization]] — Оптимизация доставки изображений: локализация в WebP (public/), калибровка sizes и ускорение LCP/FCP.
- [[frontend/performance-third-party-scripts]] — Оптимизация Lighthouse, анализ нагрузки на main-thread и временное отключение AdSense.
- [[frontend/mobile-menu]] — Премиальное мобильное меню с использованием Framer Motion и Tailwind CSS.
- [[frontend/responsive-layout]] — Mobile-first адаптивные сетки для карточек блога, разделов и футера.
- [[frontend/workouts-ui]] — Дизайн карточек WorkoutCard, фильтры всех категорий, UX перенос описания после пагинации и информационная иерархия.
- [[frontend/pagination-system]] — Архитектура пагинации каталогов (блог и тренировки) по 9 карточек, Strapi v5 API, SEO-чистые URL (`/blog/page/2`), редиректы и компонент в дизайн-системе FitWay.
- [[frontend/related-articles]] — Подбор похожих публикаций по категории статьи, fallback и адаптивная 3-колоночная сетка.
- [[frontend/blog-ui]] — Компоненты карточек блога, кликабельный AuthorBox, мобильная верстка постов и организация контента.
- [[frontend/blog-date-sorting-metadata]] — Синхронизация дат создания (`createdAt`), сортировка по дате добавления и вывод автора/категории.
- [[frontend/social-share-and-anchors]] — Социальный шеринг (X/Twitter, Facebook, Web Share API, буфер обмена), фикс абсолютных протокольных URL для Twitterbot и интерактивные якоря в тренировках.
- [[frontend/markdown-tables-gfm]] — Поддержка Markdown-таблиц (GFM), зачеркивания и списков через `remark-gfm` в `ReactMarkdown`.
- [[frontend/external-links-eeat]] — Обработка внешних ссылок в блоге (`target="_blank"`, `rel="noopener noreferrer"`), стандарты `dofollow` и E-E-A-T цитирование авторитетных источников (PubMed/NCBI).
- [[frontend/table-of_contents]] — Premium Table of Contents with Scroll Spy for blog articles.
- [[frontend/contact-form]] — Design, архитектура Server/Client split и реализация контактной системы.
- [[frontend/breadcrumbs]] — Global Breadcrumbs component and layout integration.
- [[frontend/seo]] — Стратегия борьбы с Thin Content, внедрение E-E-A-T сигналов и Schema.org разметки.
- [[frontend/scroll-to-top]] — Интерактивная кнопка Scroll-to-Top с круговым SVG-индикатором прогресса прокрутки (оранжевый акцент #FF8C00) и плавной анимацией.
- [[frontend/editorial-policy]] — Редакционная политика, стандарты E-E-A-T, архитектура рецензирования (Peer Review) и верификация контента.
- [[frontend/authors-system]] — E-E-A-T architecture for premium author profiles and content linking.
- [[frontend/testimonials-reviews-system]] — Интеграция реальных отзывов тренировок, динамическая статистика платформы (Workouts, Rating, Coaches, Reviews) по Vercel React Best Practices, кастомный бесконечный Swiper Coverflow слайдер и Schema.org Review разметка.
- [[frontend/trust-signals-contacts]] — Архитектура сигналов доверия (Trust Signals/E-E-A-T): устранение фейковых адресов и телефонов, настройка доменной почты `support@fitway.best` (Catch-all redirect), SLA поддержки и чистая Schema.org разметка для прохождения Google AdSense.
- [[frontend/blog-category-content-system]] — SEO-система категорий блога: кастомные H1, intro, rich-text статьи, metaTitle/metaDescription и фикс дублирования заголовка в Next.js.
- [[frontend/blog-category-hub]] — Премиальный хаб категорий блога (`/blog/category`), устранение 404, Schema.org CollectionPage и верстка карточек на полную ширину.
- [[frontend/html-sitemap]] — Премиальная страница HTML-карты сайта (`/sitemap`): архитектура SSR/ISR, группировка статей по рубрикам, быстрые якоря, метрики и Schema.org разметка.
- [[frontend/adsense-privacy-policy-compliance]] — Аудит Privacy Policy для Google AdSense, регламент GDPR CMP-баннеров и устранение задваивания бренда в `<title>` (`| FitWay | FitWay`).
- [[frontend/fitness-calculators-pseo]] — Архитектура Programmatic SEO (pSEO): Hub & Spoke модель (`/tools` + 5 посадочных страниц), интерактивные калькуляторы (Macro, 1RM, Ideal Weight, BMI, Calories), микроразметка Schema.org и синхронизация карт сайта.
- [[frontend/navigation-mega-menu]] — Двухуровневая система навигации: премиальный десктопный мега-дропдаун (`left-0`, `w-[460px]`, центрированный glow), анимированный аккордеон мобильного меню, логотип в шапке дровера и официальные ссылки соцсетей.
- [[frontend/gsc-api-integration]] — Интеграция с Google Search Console API через сервисный аккаунт Google Cloud, CLI-клиент `scripts/gsc_client.py`, кэширование аналитики в `brain/data/gsc-latest.json` и URL Inspection API.
- [[frontend/ga4-api-integration]] — Интеграция с Google Analytics 4 (Data API v1beta) через сервисный аккаунт Google Cloud, CLI-клиент `scripts/ga4_client.py`, аудит удержания, выявление «zombie-страниц» и защита от санкций AdSense.
- [[frontend/google-indexing-api]] — Google Indexing API service (`scripts/indexing/index.js`), dual OAuth 2.0 / Service Account auth, persistent token caching, and automated URL indexing for AI agents.
- [[frontend/psi-api-integration]] — Google PageSpeed Insights (PSI) API v5 client (`scripts/pagespeed/index.js`), API key storage in `credentials/`, Lab/CrUX Core Web Vitals extraction, and `brain/data/psi-latest.json` cache.
- [[frontend/gsc-crawled-not-indexed-resolution]] — Разбор и ликвидация статуса GSC «Проскановано – наразі не проіндексовано» (15 URL), устранение каннибализации запросов (Dumbbell Overload) и кольцевая перелинковка.
- [[frontend/ai-agents-skills-architecture]] — Архитектура AI-агентов (`seo-adsense-architect`) и контентных навыков FitWay, E-E-A-T рецензенты (`reviewedBy`), анти-AI фильтры (запрет em dash) и Hub & Spoke перелинковка.

## 🚀 Deployment
- [[deploy/nginx]] — Production Nginx reverse proxy for Next.js and Strapi, SSL termination, `100M` upload limits, and HTTP/2 configuration.
- [[deploy/cicd-vps-pipeline]] — Автоматизированный CI/CD пайплайн на Ubuntu VPS (GitHub Actions, SSH, selective build Strapi/Next.js, PM2).
- [[deploy/nextjs-build-failure]] — Handling missing .next manifests and 502 errors.

## 🐛 Bugs & Gotchas
- [[bugs/nextjs-image-0byte-cache-poisoning]] — Next.js 14 `_next/image` 0-byte cache poisoning with `minimumCacheTTL`, missing `sharp`, and misnamed hero WebP fix.
- [[bugs/stat-counter-decimal-truncation]] — Срез дробной части рейтинга (`Math.floor`) и предотвращение spring-овершута в счетчике `StatCounter` при анимациях Framer Motion.
- [[bugs/schema-review-itemreviewed-parent-node]] — Предупреждение Google Search Console («Вбудований об’єкт <parent_node> не може містити поле itemReviewed»): конфликт иерархии Schema.org Review внутри Organization.
- [[bugs/twitter-embed-video-403-hydration]] — Twitter/X видео 403 Forbidden (Cloudflare anti-hotlinking) и устранение ошибок гидратации React (#418, #423) при встраивании твитов.
- [[bugs/hydration-errors]] — Ошибки гидратации React в Next.js: правила вложенности тегов, клиентские хуки и таймзоны.
- [[bugs/canonical-tag-inheritance]] — Google Search Console («Вариант страницы с тегом canonical»): наследование дефолтного canonical из layout.tsx в динамические категории блога.
- [[bugs/robots-next-directory-blocking]] — Блокировка системной директории `/_next/` в robots.txt: ошибка запрета CSS/JS/шрифтов для рендеринга Googlebot и ложные статусы GSC.
- [[bugs/framer-motion-animation-flicker]] — Мерцание и рывки карточек при появлении (конфликт Framer Motion и Tailwind `transition-all`, фоновые блуры, `viewport.once`).
- [[bugs/nextjs-dev-build-conflict]] — Поломка `npm run dev` при параллельном запуске `npm run build` (конфликт блокировки `.next/` на Windows).
- [[bugs/nextjs-prerender-fetch-failed]] — Ошибка сборки SSG prerender (fetch failed) и 404 на CSS/JS чанки на проде.
- [[bugs/framer-motion-type-errors]] — Фикс ошибки TypeScript с массивом ease во Framer Motion.
- [[bugs/strapi-type-errors]] — Fixing TS2345 during new collection creation.
- [[bugs/frontend-media-nulls]] — Fixing TypeError when Strapi images are missing.
- [[bugs/build-errors]] — Ошибки сборки: OOM на VPS, конфликт `useState`/`metadata` в App Router.
- [[bugs/strapi-reviews-400]] — Fix for 400 Bad Request when filtering reviews by workout (Permissions issue).

## ⚙️ Core & Wiki
- [[core/llm-wiki]] — Documentation on this wiki's pattern.

## Recent Production Notes
- [[deploy/strapi-media-production]] - Production Strapi media URLs, `api.fitway.best`, SSL, PM2 env updates, and Next Image remote patterns.

