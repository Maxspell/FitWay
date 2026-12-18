# Production Nginx Reverse Proxy & HTTP/2

Nginx (`1.18.0` on Ubuntu VPS) acts as the SSL-terminating reverse proxy in front of Next.js (`localhost:3000`) and Strapi (`localhost:1337`).

## Active Site Configs
- `/etc/nginx/sites-available/nextjs` (symlinked in `sites-enabled/nextjs`):
  - `www.fitway.best` (443 SSL + HTTP/2) -> `301` redirect to `https://fitway.best`
  - `fitway.best` (443 SSL + HTTP/2) -> `proxy_pass http://localhost:3000`
  - `fitway.best`, `www.fitway.best` (80) -> `301` redirect to `https://fitway.best`
- `/etc/nginx/sites-available/strapi` (symlinked in `sites-enabled/strapi`):
  - `admin.fitway.best` (443 SSL + HTTP/2) -> `proxy_pass http://localhost:1337` (`client_max_body_size 100M`)
  - `api.fitway.best` (443 SSL + HTTP/2) -> `proxy_pass http://localhost:1337` (`client_max_body_size 100M`)
  - Port `80` blocks redirect to HTTPS (`301`).

## HTTP/2 Configuration
All HTTPS `server` blocks must include `http2` on the `listen` directive to pass Lighthouse's **Modern HTTP** audit and enable multiplexed asset delivery for Next.js chunks and Strapi media:

```nginx
listen 443 ssl http2;
```

After editing any site config on the VPS:
```bash
nginx -t && systemctl reload nginx
```

Verify HTTP/2 is active:
```bash
curl -sI --http2 https://fitway.best | head -n 3
curl -sI --http2 https://api.fitway.best | head -n 3
```

## Related
- [[deploy/cicd-vps-pipeline]]
- [[deploy/strapi-media-production]]
- [[frontend/psi-api-integration]]
