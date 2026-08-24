const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

document.getElementById("year").textContent = new Date().getFullYear();

const form = document.getElementById("leadForm");
const generated = document.getElementById("generated");
const generatedText = document.getElementById("generatedText");
const copyBtn = document.getElementById("copyBtn");
const submitButton = form.querySelector('button[type="submit"]');

// Replace this with your n8n Production Webhook URL.
// Example: https://your-n8n-domain.com/webhook/ofw-homelink-lead
const N8N_WEBHOOK_URL = "https://bhatzn8n.bhatz.site/webhook-test/ofw-homelink";

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const contactMethod = document.getElementById("contactMethod").value;
  const country = document.getElementById("country").value.trim();
  const location = document.getElementById("location").value.trim();
  const budget = document.getElementById("budget").value.trim();
  const message = document.getElementById("message").value.trim();
  const consent = document.getElementById("privacyConsent").checked;

  if (!consent) {
    alert("Please agree to the Privacy Policy before submitting.");
    return;
  }

  const inquiryText =
`Hello OFW HomeLink! My name is ${name || "—"}.
My email address is ${email || "—"}.
My WhatsApp / Viber / mobile number is ${phone || "—"}.
Preferred contact method: ${contactMethod || "—"}.
I am currently based in ${country || "—"}.
Preferred property location: ${location || "—"}.
Budget / payment preference: ${budget || "—"}.
What I'm looking for: ${message || "I'd like to know more about available house & lot options."}

Please send me available options and the next steps. Thank you!`;

  const payload = {
    name,
    email,
    phone,
    preferred_contact_method: contactMethod,
    country,
    preferred_location: location,
    budget_or_payment_preference: budget,
    message,
    inquiry_text: inquiryText,
    privacy_consent: consent,
    source: "OFW HomeLink Website",
    page_url: window.location.href,
    submitted_at: new Date().toISOString()
  };

  submitButton.disabled = true;
  submitButton.textContent = "Sending...";

  try {
    if (N8N_WEBHOOK_URL === "YOUR_N8N_WEBHOOK_URL_HERE") {
      throw new Error("Webhook URL is not configured yet.");
    }

    const response = await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`Webhook returned HTTP ${response.status}`);
    }

    generatedText.textContent = "Thank you! Your inquiry was sent successfully. OFW HomeLink can now process it through the connected workflow.";
    generated.hidden = false;
    form.reset();
  } catch (error) {
    console.error(error);
    generatedText.textContent = inquiryText + "\n\nThe automatic submission could not be completed. You can copy this message and send it directly to OFW HomeLink.";
    generated.hidden = false;
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Send My Inquiry";
    generated.scrollIntoView({behavior: "smooth", block: "nearest"});
  }
});

copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(generatedText.textContent);
    copyBtn.textContent = "Copied!";
    setTimeout(() => copyBtn.textContent = "Copy message", 1600);
  } catch {
    copyBtn.textContent = "Select & copy manually";
  }
});
