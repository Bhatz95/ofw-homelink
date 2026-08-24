OFW HomeLink Website — n8n Ready

Included:
- index.html
- privacy-policy.html
- styles.css
- script.js
- logo.png
- hero-cover.png

n8n setup:
1. In n8n, create a Webhook node.
2. Set it to POST.
3. Use the Production Webhook URL after testing.
4. Open script.js.
5. Replace:
   YOUR_N8N_WEBHOOK_URL_HERE
   with your actual n8n Production Webhook URL.
6. Make sure your n8n instance accepts requests from your website domain and that HTTPS is enabled.

The website sends JSON containing:
- name
- email
- phone
- preferred_contact_method
- country
- preferred_location
- budget_or_payment_preference
- message
- inquiry_text
- privacy_consent
- source
- page_url
- submitted_at

Privacy:
- A separate privacy-policy.html page has been added.
- The homepage design remains intact.
- The inquiry form now requires privacy consent before sending.

Security note:
Do not place passwords, API keys, bearer tokens, or private credentials directly in script.js because it is public in the visitor's browser. If your n8n webhook requires sensitive authentication, route the form through a serverless/backend endpoint instead.


Lead follow-up update:
- Email address is required.
- WhatsApp / Viber / Mobile accepts international numbers.
- Preferred contact method is required.
