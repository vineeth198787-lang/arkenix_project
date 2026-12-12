# Hostinger VPS deployment

The React site is built with Vite and served by the included Express server. The same server exposes the contact and newsletter APIs. Nginx can proxy the public domain to the Node process.

## Deploy with Coolify

1. In Coolify, create a **Public Repository** application using `https://github.com/vineeth198787-lang/arkenix_project.git` and branch `main`.
2. Select the **Nixpacks** build pack and `/` as the base directory.
3. Use `npm ci && npm run build` as the build command and `npm start` as the start command.
4. Expose container port `3000`. Add `PORT=3000`, `HOST=0.0.0.0`, and `TRUST_PROXY=1` as environment variables. Keep the service behind Coolify's proxy; do not publish port 3000 directly to the internet.
5. Add the domain in Coolify and point its DNS A record to the VPS. Set up TLS through Coolify's proxy.

The project requires Node.js 22.12 or newer; Nixpacks reads this from `package.json`. Configure `CONTACT_TO` and the SMTP environment variables in Coolify's environment settings to enable the contact and newsletter forms. Until valid SMTP settings are added, those endpoints return an explicit configuration error. Never commit production credentials.

## Requirements

- Ubuntu VPS with Node.js 22.12+ and npm
- Nginx and PM2
- SMTP credentials from an email provider

## Install and build

Copy or clone this project to the VPS, then run:

```sh
cd /path/to/arkenix_project
npm ci
cp .env.example .env
nano .env
npm run build
npm install --global pm2
pm2 start ecosystem.config.cjs --env production
pm2 save
pm2 startup
```

Set `CONTACT_TO`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, and `SMTP_FROM` in `.env`. Use the SMTP settings provided by your mail service. Keep `.env` private and do not commit it. The mail endpoints return an explicit configuration error until valid SMTP settings are present.

## Configure Nginx and HTTPS

Copy `nginx/arkenix.conf` into `/etc/nginx/sites-available/arkenix`, replace both example hostnames, enable the site, and reload Nginx:

```sh
sudo ln -s /etc/nginx/sites-available/arkenix /etc/nginx/sites-enabled/arkenix
sudo nginx -t
sudo systemctl reload nginx
```

Point the domain's DNS A/AAAA records at the VPS. Then use Certbot with its Nginx plugin to issue and renew the TLS certificate.

The Node server binds to `0.0.0.0:3000` by default so it is reachable inside a container. On a direct VPS deployment, keep port 3000 blocked from public access and proxy to it through Nginx. For updates, pull the new code, run `npm ci && npm run build`, then `pm2 restart arkenix --update-env`.

## Local development

```sh
npm ci
npm run dev
```

Vite runs on port `5173`; the API runs on port `3001`. Configure `.env` for actual email delivery. For a production-like local run, use `npm run build && npm start`.
