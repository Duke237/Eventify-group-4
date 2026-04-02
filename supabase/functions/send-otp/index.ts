import { createClient } from "https://esm.sh/@supabase/supabase-js@2.100.0";
import { corsHeaders } from "https://esm.sh/@supabase/supabase-js@2.100.0/cors";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");
const SUPABASE_URL = Deno.env.get("SUPABASE_URL")!;
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  try {
    const { email, action } = await req.json();

    if (!email) {
      return new Response(JSON.stringify({ error: "Email is required" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

    if (action === "send") {
      // Generate 6-digit code
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000).toISOString(); // 10 min

      // Delete old codes for this email
      await supabase.from("password_reset_otps").delete().eq("email", email.toLowerCase());

      // Store new code
      const { error: insertErr } = await supabase.from("password_reset_otps").insert({
        email: email.toLowerCase(),
        code,
        expires_at: expiresAt,
      });

      if (insertErr) {
        console.error("Insert error:", insertErr);
        return new Response(JSON.stringify({ error: "Failed to generate code" }), {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      // Send email via Resend
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: "Eventify <onboarding@resend.dev>",
          to: [email],
          subject: "Your Eventify Password Reset Code",
          html: `
            <div style="font-family: 'Helvetica Neue', Arial, sans-serif; max-width: 480px; margin: 0 auto; padding: 40px 24px; background: #ffffff;">
              <div style="text-align: center; margin-bottom: 32px;">
                <h1 style="font-size: 28px; font-weight: 800; color: #2D2C3C; margin: 0;">Eventify</h1>
              </div>
              <h2 style="font-size: 22px; font-weight: 700; color: #2D2C3C; text-align: center; margin-bottom: 8px;">Password Reset Code</h2>
              <p style="font-size: 15px; color: #5A5A5A; text-align: center; margin-bottom: 28px; line-height: 1.5;">
                Use this verification code to reset your password. It expires in 10 minutes.
              </p>
              <div style="background: #F5F5F8; border-radius: 12px; padding: 24px; text-align: center; margin-bottom: 28px;">
                <span style="font-size: 36px; font-weight: 800; letter-spacing: 8px; color: #2D2C3C;">${code}</span>
              </div>
              <p style="font-size: 13px; color: #A9A9A9; text-align: center; line-height: 1.5;">
                If you didn't request this code, you can safely ignore this email.
              </p>
              <hr style="border: none; border-top: 1px solid #E5E5E5; margin: 28px 0;" />
              <p style="font-size: 12px; color: #A9A9A9; text-align: center;">© ${new Date().getFullYear()} Eventify. All rights reserved.</p>
            </div>
          `,
        }),
      });

      if (!resendRes.ok) {
        const errData = await resendRes.text();
        console.error("Resend error:", errData);
        return new Response(JSON.stringify({ error: "Failed to send email" }), {
          status: 500,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }

      return new Response(JSON.stringify({ success: true }), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });

    } else if (action === "verify") {
      const { code } = await req.json();
      // We already destructured, need to re-parse
      return new Response(JSON.stringify({ error: "Use verify endpoint correctly" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ error: "Invalid action" }), {
      status: 400,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (err) {
    console.error("Error:", err);
    return new Response(JSON.stringify({ error: "Internal server error" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
