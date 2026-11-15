# Contact form setup

When EmailJS is configured, the portfolio sends contact requests through
EmailJS and displays success only after EmailJS confirms the request. Without
configuration, the form opens a prefilled message in the visitor's default
email app; the visitor must send it there.

1. Create an EmailJS service and a template addressed to
   `naveenu4321@gmail.com`.
2. In the template, use these form variables:
   - To Email: `{{to_email}}`
   - To Name: `{{to_name}}`
   - `{{from_name}}`
   - `{{from_email}}`
   - Reply-To: `{{reply_to}}`
   - `{{project_type}}`
   - `{{message}}`
3. Copy `.env.example` to `.env.local` and enter the EmailJS service ID,
   template ID, and public key.
4. Restart the Vite development server after changing environment variables.

Only the public key belongs in the client-side environment. Do not put an
EmailJS private key or other secret in a `VITE_` variable.

The form limits EmailJS-confirmed sends in this browser to one every three minutes.
The mail-app fallback cannot confirm whether the visitor sent the draft, so it
does not start the cooldown.
EmailJS should also be configured with its own rate limits and abuse protection.
