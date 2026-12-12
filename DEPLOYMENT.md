# Hostinger VPS deployment

The React site is built with Vite and served by the included Express server. The same server exposes the contact and newsletter APIs. Nginx can proxy the public domain to the Node process.

## Requirements

- Ubuntu VPS with Node.js 20.19+ (or 22+) and npm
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

The Node server listens only on loopback (`127.0.0.1:3000`) by default; keep that port behind Nginx and expose ports 80/443 publicly. For updates, pull the new code, run `npm ci && npm run build`, then `pm2 restart arkenix --update-env`.

## Local development

```sh
npm ci
npm run dev
```

Vite runs on port `5173`; the API runs on port `3001`. Configure `.env` for actual email delivery. For a production-like local run, use `npm run build && npm start`.
