#!/usr/bin/env bash
# Lahara — one-shot VPS deploy: lahara.io (static Vite) + presale.lahara.io (Next.js)
set -euo pipefail

DOMAIN="lahara.io"
PRESALE_SUB="presale.lahara.io"
EMAIL="lc@laharaprotocollabs.com"

ROOT="/var/www/lahara"
PRESALE_DIR="$ROOT/presale"
LAHARA_DIR="$ROOT/lahara"

echo "==> [1/6] System packages"
apt update
DEBIAN_FRONTEND=noninteractive apt -y install nginx unzip curl ufw

echo "==> [2/6] Node 20 + PM2 (if missing)"
if ! command -v node >/dev/null 2>&1; then
  curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
  apt -y install nodejs
fi
command -v pm2 >/dev/null 2>&1 || npm i -g pm2

echo "==> [3/6] Firewall"
ufw allow OpenSSH || true
ufw allow 80 || true
ufw allow 443 || true
ufw --force enable || true

echo "==> [4/6] Build presale (Next.js) -> PM2 :3000"
cd "$PRESALE_DIR"
npm install
npm run build
pm2 delete presale >/dev/null 2>&1 || true
pm2 start npm --name presale -- start
pm2 save
pm2 startup systemd -u root --hp /root | tail -1 | bash || true
pm2 save

echo "==> [5/6] Build lahara.io (Vite) -> static dist/"
cd "$LAHARA_DIR"
npm install
npm run build

echo "==> [6/6] Nginx + SSL"
cat > /etc/nginx/sites-available/lahara <<NGINX
server {
    listen 80;
    server_name ${DOMAIN} www.${DOMAIN};
    root ${LAHARA_DIR}/dist;
    index index.html;
    location / { try_files \$uri \$uri/ /index.html; }
    location /assets/ { expires 30d; access_log off; }
}
server {
    listen 80;
    server_name ${PRESALE_SUB};
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
NGINX

mkdir -p /etc/nginx/sites-enabled
ln -sf /etc/nginx/sites-available/lahara /etc/nginx/sites-enabled/lahara
rm -f /etc/nginx/sites-enabled/default
# also ensure conf.d includes sites-enabled (default in Ubuntu)
nginx -t
systemctl reload nginx

apt -y install certbot python3-certbot-nginx
certbot --nginx --non-interactive --agree-tos -m "$EMAIL" \
  -d "$DOMAIN" -d "www.$DOMAIN" -d "$PRESALE_SUB" --redirect || \
  echo "!! certbot failed — make sure DNS A records resolve to this VPS, then run: certbot --nginx -d $DOMAIN -d www.$DOMAIN -d $PRESALE_SUB"

echo ""
echo "=============================================="
echo " DONE"
echo "  https://${DOMAIN}      -> lahara.io (static)"
echo "  https://${PRESALE_SUB} -> presale (Next.js)"
echo " Redeploy presale:  cd $PRESALE_DIR && npm run build && pm2 restart presale"
echo " Redeploy lahara:   cd $LAHARA_DIR && npm run build && systemctl reload nginx"
echo "=============================================="
