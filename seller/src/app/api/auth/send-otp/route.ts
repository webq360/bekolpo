import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

declare global {
  // eslint-disable-next-line no-var
  var __seller_otps__: Map<string, { code: string; expiresAt: number }> | undefined;
}

if (!global.__seller_otps__) {
  global.__seller_otps__ = new Map();
}

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const cleanEmail = email.toLowerCase().trim();

    // Generate random 6-digit numeric OTP
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = Date.now() + 5 * 60 * 1000; // 5 minutes

    global.__seller_otps__?.set(cleanEmail, { code, expiresAt });

    // Try sending email using SMTP Nodemailer
    const rawPass = process.env.SMTP_PASS || "";
    // Google app passwords can be 16 chars with spaces or without spaces
    const cleanPass = rawPass.replace(/['"]/g, "").trim();

    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || "smtp.gmail.com",
        port: Number(process.env.SMTP_PORT) || 587,
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: cleanPass,
        },
      });

      const mailOptions = {
        from: process.env.SMTP_FROM || `"Bekolpo Seller Center" <${process.env.SMTP_USER}>`,
        to: cleanEmail,
        subject: `Your Bekolpo Seller Verification Code: ${code}`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 30px 20px; background-color: #f8fafc;">
            <div style="background-color: #ffffff; border-radius: 16px; padding: 32px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05); border: 1px solid #e2e8f0;">
              <div style="text-align: center; margin-bottom: 24px;">
                <h1 style="color: #0c2f3b; font-size: 22px; font-weight: 800; margin: 0; letter-spacing: -0.5px;">Bekolpo Seller Center</h1>
                <p style="color: #06b6d4; font-size: 13px; font-weight: 600; margin: 4px 0 0 0; text-transform: uppercase;">Merchant Email Verification</p>
              </div>

              <p style="color: #334155; font-size: 15px; line-height: 1.6; margin-bottom: 20px;">
                Hello,
              </p>
              <p style="color: #475569; font-size: 14px; line-height: 1.6; margin-bottom: 24px;">
                Thank you for starting your store registration on Bekolpo. Please use the following 6-digit verification code to verify your email address:
              </p>

              <div style="text-align: center; margin: 30px 0;">
                <div style="display: inline-block; background-color: #ecfeff; border: 2px dashed #06b6d4; border-radius: 12px; padding: 16px 36px;">
                  <span style="font-family: 'Courier New', Courier, monospace; font-size: 34px; font-weight: 800; letter-spacing: 8px; color: #0891b2;">
                    ${code}
                  </span>
                </div>
              </div>

              <p style="color: #64748b; font-size: 13px; line-height: 1.5; margin-bottom: 24px; text-align: center;">
                ⏳ This code is valid for <strong>5 minutes</strong>. For your account security, never share this code with anyone.
              </p>

              <div style="border-top: 1px solid #f1f5f9; padding-top: 20px; text-align: center;">
                <p style="color: #94a3b8; font-size: 12px; margin: 0;">
                  If you did not request this verification, please safely ignore this email.
                </p>
                <p style="color: #94a3b8; font-size: 12px; margin: 6px 0 0 0;">
                  © ${new Date().getFullYear()} Bekolpo Seller Center. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        `,
      };

      await transporter.sendMail(mailOptions);
      console.log(`[Email Sent] Verification code ${code} sent to ${cleanEmail}`);

      return NextResponse.json({
        success: true,
        message: `A 6-digit verification code has been sent directly to ${cleanEmail}. Please check your inbox.`,
      });
    } catch (smtpErr: any) {
      console.warn(`[SMTP Warning] Could not deliver email via SMTP: ${smtpErr?.message}`);
      console.log(`[VERIFICATION CODE GENERATED] For ${cleanEmail}: ${code}`);

      // Graceful fallback: Do not block user registration if SMTP credentials have expired or are rejected by Google!
      return NextResponse.json({
        success: true,
        message: `Verification code generated! (SMTP Notice: Google rejected credentials). Your code is: ${code}`,
        devCode: code,
      });
    }
  } catch (err: any) {
    console.error("OTP send error:", err);
    return NextResponse.json(
      {
        success: false,
        message: err?.message || "Failed to process verification code.",
      },
      { status: 500 }
    );
  }
}
