import { Resend } from 'resend';
import { EVENT_CONFIG } from '@/config/event';

export interface SendApprovalEmailOptions {
  toEmail: string;
  guestName: string;
  guestId: string;
  ticketPdfBuffer: Buffer | Uint8Array;
  ticketPageUrl: string;
}

export async function sendApprovalEmail({
  toEmail,
  guestName,
  guestId,
  ticketPdfBuffer,
  ticketPageUrl,
}: SendApprovalEmailOptions): Promise<{ success: boolean; id?: string; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL || 'Funmi @ 60 <invitations@funmi60.com>';

  if (!apiKey) {
    console.warn('RESEND_API_KEY is not defined. Email simulated for local testing.');
    return {
      success: true,
      id: 'simulated_' + Date.now(),
    };
  }

  const resend = new Resend(apiKey);

  const emailHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>You're Invited: Fabulous Funmi @ 60</title>
  <style>
    body {
      background-color: #F7F2E8;
      font-family: Georgia, 'Times New Roman', serif;
      margin: 0;
      padding: 30px 15px;
      color: #171A17;
    }
    .container {
      max-width: 580px;
      margin: 0 auto;
      background-color: #FAF7F0;
      border: 1px solid #145A45;
      padding: 40px 30px;
      text-align: center;
    }
    .eyebrow {
      font-family: Helvetica, Arial, sans-serif;
      font-size: 11px;
      letter-spacing: 2px;
      text-transform: uppercase;
      color: #60665F;
      margin-bottom: 12px;
    }
    .title {
      font-size: 26px;
      font-weight: bold;
      color: #145A45;
      margin: 0 0 6px 0;
      letter-spacing: 1px;
    }
    .subtitle {
      font-style: italic;
      font-size: 14px;
      color: #60665F;
      margin: 0 0 24px 0;
    }
    .rule {
      width: 80px;
      height: 1px;
      background-color: #C5A059;
      margin: 0 auto 28px auto;
    }
    .salutation {
      font-size: 16px;
      line-height: 1.6;
      margin-bottom: 24px;
      color: #171A17;
    }
    .details-box {
      border: 1px solid #D6CEBF;
      background-color: #F7F2E8;
      padding: 20px;
      margin: 24px 0;
      text-align: center;
    }
    .detail-label {
      font-family: Helvetica, Arial, sans-serif;
      font-size: 10px;
      letter-spacing: 1.5px;
      color: #60665F;
      text-transform: uppercase;
      margin-top: 10px;
      margin-bottom: 4px;
    }
    .detail-val {
      font-size: 15px;
      font-weight: bold;
      color: #145A45;
      margin-bottom: 12px;
    }
    .button {
      display: inline-block;
      background-color: #145A45;
      color: #F7F2E8 !important;
      text-decoration: none;
      padding: 13px 28px;
      font-family: Helvetica, Arial, sans-serif;
      font-size: 13px;
      font-weight: bold;
      letter-spacing: 1px;
      margin: 15px 0;
    }
    .footer {
      font-family: Helvetica, Arial, sans-serif;
      font-size: 11px;
      color: #60665F;
      margin-top: 30px;
      line-height: 1.5;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="eyebrow">Official Invitation</div>
    <h1 class="title">${EVENT_CONFIG.headline}</h1>
    <p class="subtitle">${EVENT_CONFIG.eventName}</p>
    <div class="rule"></div>

    <p class="salutation">
      Dear <strong>${guestName}</strong>,<br>
      Your RSVP has been approved. We are delighted to confirm your invitation to celebrate the 60th birthday of Funmilayo Ogunbanwo.
    </p>

    <div class="details-box">
      <div class="detail-label">Guest Identification</div>
      <div class="detail-val">${guestId}</div>

      <div class="detail-label">Date and Time</div>
      <div class="detail-val">${EVENT_CONFIG.date} at ${EVENT_CONFIG.time}</div>

      <div class="detail-label">Venue</div>
      <div class="detail-val">${EVENT_CONFIG.venueName}</div>
      <div style="font-size: 13px; color: #60665F; margin-top: -6px;">${EVENT_CONFIG.venueAddress}</div>

      <div class="detail-label">Color of the Day</div>
      <div class="detail-val">${EVENT_CONFIG.colorOfTheDay}</div>
    </div>

    <div>
      <a href="${ticketPageUrl}" class="button">VIEW YOUR DIGITAL TICKET</a>
    </div>

    <p style="font-size: 13px; color: #60665F; margin-top: 16px;">
      <a href="${EVENT_CONFIG.directionsUrl}" style="color: #145A45; text-decoration: underline;">
        OpenStreetMap Directions to Venue
      </a>
    </p>

    <div class="footer">
      Your official PDF invitation is attached to this email.<br>
      This invitation admits one person only. Please present your digital ticket or PDF upon arrival.
    </div>
  </div>
</body>
</html>
  `;

  try {
    const pdfBuffer = Buffer.isBuffer(ticketPdfBuffer)
      ? ticketPdfBuffer
      : Buffer.from(ticketPdfBuffer);

    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      subject: "You're Invited: Fabulous Funmi @ 60",
      html: emailHtml,
      attachments: [
        {
          filename: `Fabulous_Funmi_60_${guestId}.pdf`,
          content: pdfBuffer,
        },
      ],
    });

    if (error) {
      console.error('Resend email error:', error);
      return { success: false, error: error.message };
    }

    return { success: true, id: data?.id };
  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown email sending error';
    console.error('Failed to send Resend email:', errorMsg);
    return { success: false, error: errorMsg };
  }
}
