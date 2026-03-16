
export async function POST(request) {
  try {
    const { name, email, message } = await request.json();
    if (!name || !email || !message) return new Response(JSON.stringify({ ok:false, error:'Missing fields'}),{status:400});
    const provider = process.env.EMAIL_PROVIDER || 'mailgun';
    if (provider === 'mailgun') {
      const domain = process.env.MAILGUN_DOMAIN;
      const key = process.env.MAILGUN_API_KEY;
      const form = new URLSearchParams();
      form.append("from", `Kilovox Website <no-reply@${domain}>`);
      form.append("to", process.env.CONTACT_TO || "hello@kilovox.io");
      form.append("subject", `Kilovox Contact: ${name}`);
      form.append("text", `From: ${name} <${email}>\n\n${message}`);
      const resp = await fetch(`https://api.mailgun.net/v3/${domain}/messages`, {
        method: "POST",
        headers: { "Authorization": "Basic " + Buffer.from("api:" + key).toString("base64"), "Content-Type":"application/x-www-form-urlencoded" },
        body: form
      });
      if (!resp.ok) throw new Error("Mailgun send failed: " + resp.status);
    } else {
      const key = process.env.SENDGRID_API_KEY;
      const resp = await fetch("https://api.sendgrid.com/v3/mail/send", {
        method: "POST",
        headers: { "Authorization": `Bearer ${key}`, "Content-Type":"application/json" },
        body: JSON.stringify({
          personalizations: [{ to: [{ email: process.env.CONTACT_TO || "hello@kilovox.io" }] }],
          from: { email: process.env.SENDGRID_FROM || "no-reply@kilo-vox.com" },
          subject: `Kilovox Contact: ${name}`,
          content: [{ type: "text/plain", value: `From: ${name} <${email}>\n\n${message}` }]
        })
      });
      if (!resp.ok) throw new Error("SendGrid send failed: " + resp.status);
    }
    return new Response(JSON.stringify({ ok:true }), { status: 200 });
  } catch (e) {
    return new Response(JSON.stringify({ ok:false, error:e.message }), { status: 500 });
  }
}
