- Save skeleton of repo (follow steps below for rough setup)
    - Configure Cloudflare for URL and DNS
    - Create staging/production environments on Vercel (and add secrets)
    - Create staging/production environments on Railway (and add secrets)
    - Create staging/production environments on NeonDB (and add secrets)
    - Create superuser
    - Create Resend API key
    - Test auth flow (with email sending)

FRONTEND
- Branding
    - favicon
    - public/logo.png
    - globals.css
    - src/app/layout.tsx (fonts)
    - `auth_views` email templates
    - src/components
- Update for relevance
    - landing pages (about, contact, privacy, terms)


OTHER
- Set up pytest
- Design auth pages
    - Login
    - signup
    - Verify email
    - Forgot Password
    - Reset Password
- Design landing pages (about, contact, privacy, terms)
- Create metrics page in admin.py for admin dashboard
- Update `send_new_user_notification`/`send_account_deactivation_notification` to send to specific email to me/Lavi
- Set up Google/Apple SSO
- Set up S3

TECHDEBT
- Upgrade to Node 24
- Move away from Nixpacks for Railway deployment (it's deprecated)
