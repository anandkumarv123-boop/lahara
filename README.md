# Lahara full deploy — lahara.io + presale.lahara.io

```
lahara/      -> lahara.io (Vite static, fresh dist included)
presale/     -> presale.lahara.io (Next.js, Stage 3 neon)
deploy.sh    -> hosts BOTH on a single VPS
```

## DNS (Spaceship — must be set first)
A `@`        → your VPS IP
A `www`      → your VPS IP
A `presale`  → your VPS IP

Confirm with `dig +short lahara.io` (or `nslookup`) before running deploy.

## Deploy (one command)
```bash
# on VPS as root
mkdir -p /var/www/lahara
# upload this zip into /var/www/lahara and unzip:
cd /var/www/lahara && unzip -o /var/www/lahara_full_deploy.zip
# edit DOMAIN/EMAIL at top of deploy.sh if needed:
nano deploy.sh
bash deploy.sh
```

## Redeploy
- Presale:  `cd /var/www/lahara/presale && npm run build && pm2 restart presale`
- Lahara:   `cd /var/www/lahara/lahara && npm run build && systemctl reload nginx`
