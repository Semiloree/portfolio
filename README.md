# Ojo Jesusemilore Portfolio (Next.js + Tailwind + Framer Motion)

## Run locally
    npm install
    cp .env.local.example .env.local   # then fill in SMTP values
    npm run dev                        # http://localhost:3000

## Images
Put your images in public/images using the filenames in public/images/README.md
(profile-pic.png, favicon.png, uiux-1-1.png ... webapp-4-2.png).

## Contact form (nodemailer)
src/app/api/contact/route.js sends mail using the SMTP_* env vars.
For Gmail use an App Password (https://myaccount.google.com/apppasswords).

## Deploy (Vercel)
1. Push this folder to a GitHub repo.
2. Import it at vercel.com, then add SMTP_HOST, SMTP_PORT, SMTP_SECURE,
   SMTP_USER, SMTP_PASS, CONTACT_TO_EMAIL under Settings > Environment Variables.
3. Deploy. (GitHub Pages cannot run the contact API route.)
