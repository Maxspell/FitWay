# Next.js 14 Image Optimizer 0-Byte Cache Poisoning (`_next/image`)

## Symptom
- Homepage hero image (`HeroVisuals.tsx`) stopped rendering on Windows 1920px laptops (125%–150% DPI scaling) and iPhone 7 (2x DPR), while still appearing on MacBook 1440px Retina displays.
- DevTools showed `<img class="object-cover">` mounted at full dimensions (`378.4 × 548.4`) with `opacity: 1`, but no visual pixels.
- Probing `/_next/image?url=%2Fimages%2Fhero-fitness.webp&w=...&q=70` on production (`https://fitway.best`) revealed that `w=640` (selected by 380px × 1.25/1.5 DPR on Windows and 300px × 2 DPR on iPhone 7) returned `HTTP 200 OK` with `Content-Length: 0`, `X-Nextjs-Cache: HIT`, and `ETag: 47DEQpj8HBSa+-TImW+5JCeuQeRkm5NMpJWZG3hSuFU=` (SHA-256 of an empty buffer), whereas `w=828` (MacBook 1440px Retina: 380px × 2) returned `37,962` bytes.

## Root Causes
1. **30-Day Cache of 0-Byte Responses in Next.js 14.1.3 (`image-optimizer.js`)**:
   - `frontend/next.config.mjs` sets `images.minimumCacheTTL: 2592000` (30 days).
   - In `next/dist/server/image-optimizer.js`, `fetchInternalImage` forwards `_req.method` when reading internal static files. Any `HEAD` request to an uncached `/_next/image` variant fetches a `0`-byte buffer (`upstreamBuffer`), fails `optimizeImage`, hits the fallback `if (upstreamBuffer && upstreamType)` (an empty `Buffer` is truthy in JS), and caches the `0`-byte file in `.next/cache/images/` for 30 days.
   - Concurrent Squoosh worker failures/timeouts under VPS load can similarly poison individual width variants.
2. **Missing `sharp` Dependency (`frontend/package.json`)**:
   - Without `sharp`, Next.js 14.1.3 fell back to the single-threaded WASM `squoosh` worker (`jest-worker`), causing high CPU usage and timeout sensitivity on the VPS.
3. **Misnamed Source Asset & Persistent Cache Across Deploys**:
   - `frontend/public/images/hero-fitness.webp` was actually a `650×433` JPEG (`74,556` bytes) saved with a `.webp` extension.
   - `.github/workflows/deploy.yml` rebuilt Next.js (`npm run build`) without clearing `.next/cache/images`, leaving poisoned 0-byte entries active across deployments.

## Resolution
1. **Installed `sharp@^0.33.5`** in `frontend/package.json` (compatible with Node `^18.17.0 || ^20.3.0 || >=21.0.0` and Ubuntu 20.04 glibc) so Next.js uses native `libvips` instead of Squoosh WASM.
2. **Converted `frontend/public/images/hero-fitness.webp`** to a genuine `650×433` WebP file (`58,446` bytes).
3. **Switched `HeroVisuals.tsx` to Static ES Import** (`import heroFitnessImg from "../../../public/images/hero-fitness.webp"`), generating content-hashed `/_next/static/media/hero-fitness.<hash>.webp` URLs that bypass any stale/poisoned `.next/cache/images` keys on deployment.
4. **Preserve Warm Image Cache Across Deploys**:
   - Unconditional `rm -rf .next/cache/images` was removed from `.github/workflows/deploy.yml` so frequent frontend deploys keep `.next/cache/images` warm. Because `HeroVisuals.tsx` uses a content-hashed static import, it automatically gets a fresh cache key; if legacy 0-byte entries remain on other routes from before `sharp` was installed, run `rm -rf /var/www/FitWay/frontend/.next/cache/images` once over SSH.

## Related Notes
- [[frontend/image-delivery-optimization]]
- [[frontend/performance-third-party-scripts]]
- [[deploy/cicd-vps-pipeline]]
- [[index]]
