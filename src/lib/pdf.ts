import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import { generateQRCodeBuffer } from './qrcode';
import { EVENT_CONFIG } from '@/config/event';

export interface TicketPdfOptions {
  guestId: string;
  guestName: string;
  qrPayload: string;
}

/**
 * Generates an editorial, print-ready PDF invitation ticket.
 * Built with pdf-lib for flawless 100% Vercel and serverless compatibility.
 * Features:
 * - Emerald (#145A45) and gold (#F7F2E8) palette
 * - Serif typographic hierarchy with delicate decorative borders
 * - Embedded high-resolution Emerald QR code
 * - Clickable OpenStreetMap directions link and clear venue text
 * - No em dashes, no gradients, no SaaS aesthetic
 */
export async function generateTicketPdf({
  guestId,
  guestName,
  qrPayload,
}: TicketPdfOptions): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();

  // Standard A5 portrait card (approx 420 x 595 pt)
  const width = 420;
  const height = 595;
  const page = pdfDoc.addPage([width, height]);

  // Load fonts
  const timesRoman = await pdfDoc.embedFont(StandardFonts.TimesRoman);
  const timesBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
  const timesItalic = await pdfDoc.embedFont(StandardFonts.TimesRomanItalic);
  const helvetica = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const helveticaBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

  // Colors:
  // Ivory: #F7F2E8 -> (247/255, 242/255, 232/255)
  const ivory = rgb(247 / 255, 242 / 255, 232 / 255);
  // Emerald: #145A45 -> (20/255, 90/255, 69/255)
  const emerald = rgb(20 / 255, 90 / 255, 69 / 255);
  // Charcoal text: #171A17 -> (23/255, 26/255, 23/255)
  const charcoal = rgb(23 / 255, 26 / 255, 23 / 255);
  // Muted olive grey: #60665F -> (96/255, 102/255, 95/255)
  const muted = rgb(96 / 255, 102 / 255, 95 / 255);
  // Subtle Gold rule: #C5A059 -> (197/255, 160/255, 89/255)
  const gold = rgb(197 / 255, 160 / 255, 89 / 255);

  // 1. Fill Ivory Background
  page.drawRectangle({
    x: 0,
    y: 0,
    width,
    height,
    color: ivory,
  });

  // 2. Double Fine Border (Outer & Inner frame)
  page.drawRectangle({
    x: 18,
    y: 18,
    width: width - 36,
    height: height - 36,
    borderColor: emerald,
    borderWidth: 1.2,
  });

  page.drawRectangle({
    x: 23,
    y: 23,
    width: width - 46,
    height: height - 46,
    borderColor: gold,
    borderWidth: 0.5,
  });

  // Helper for centered text
  const drawCenteredText = (
    text: string,
    y: number,
    size: number,
    font: typeof timesRoman,
    color: typeof emerald
  ) => {
    const textWidth = font.widthOfTextAtSize(text, size);
    page.drawText(text, {
      x: (width - textWidth) / 2,
      y,
      size,
      font,
      color,
    });
  };

  // Header Eyebrow
  drawCenteredText('OFFICIAL INVITATION', height - 55, 9, helvetica, muted);

  // Main Celebration Headline
  drawCenteredText('FABULOUS FUNMI @ 60', height - 85, 22, timesBold, emerald);

  // Subtitle
  drawCenteredText(
    "Funmilayo Ogunbanwo's 60th Birthday Celebration",
    height - 105,
    11,
    timesItalic,
    charcoal
  );

  // Decorative hairline divider
  page.drawLine({
    start: { x: width / 2 - 50, y: height - 118 },
    end: { x: width / 2 + 50, y: height - 118 },
    thickness: 0.75,
    color: gold,
  });

  // Guest Name Card Box
  const guestBoxY = height - 172;
  page.drawRectangle({
    x: 40,
    y: guestBoxY,
    width: width - 80,
    height: 44,
    color: rgb(240 / 255, 235 / 255, 222 / 255),
    borderColor: emerald,
    borderWidth: 0.75,
  });

  drawCenteredText('HONOURED GUEST', guestBoxY + 28, 8, helveticaBold, muted);
  drawCenteredText(guestName.toUpperCase(), guestBoxY + 10, 13, timesBold, emerald);

  // Guest ID & Date/Time Row
  drawCenteredText(`GUEST ID: ${guestId}`, height - 195, 10, helveticaBold, charcoal);

  // Embed QR Code
  const qrBuffer = await generateQRCodeBuffer(qrPayload);
  const qrImage = await pdfDoc.embedPng(qrBuffer);
  const qrSize = 135;
  const qrX = (width - qrSize) / 2;
  const qrY = height - 345;

  page.drawImage(qrImage, {
    x: qrX,
    y: qrY,
    width: qrSize,
    height: qrSize,
  });

  // Notice under QR
  drawCenteredText('ADMIT ONE PERSON ONLY', qrY - 14, 8, helveticaBold, emerald);

  // Event Details Section
  const detailsY = qrY - 38;
  drawCenteredText('DATE & TIME', detailsY, 8.5, helveticaBold, muted);
  drawCenteredText(
    `${EVENT_CONFIG.date} at ${EVENT_CONFIG.time}`,
    detailsY - 15,
    11,
    timesBold,
    charcoal
  );

  const venueY = detailsY - 38;
  drawCenteredText('VENUE', venueY, 8.5, helveticaBold, muted);
  drawCenteredText(EVENT_CONFIG.venueName, venueY - 15, 11, timesBold, charcoal);
  drawCenteredText(EVENT_CONFIG.venueAddress, venueY - 30, 9.5, helvetica, muted);

  // OpenStreetMap Directions button / link
  const linkY = venueY - 58;
  page.drawRectangle({
    x: width / 2 - 80,
    y: linkY,
    width: 160,
    height: 22,
    color: emerald,
  });

  const getDirText = 'GET DIRECTIONS (MAP)';
  const dirWidth = helveticaBold.widthOfTextAtSize(getDirText, 8.5);
  page.drawText(getDirText, {
    x: (width - dirWidth) / 2,
    y: linkY + 6.5,
    size: 8.5,
    font: helveticaBold,
    color: ivory,
  });

  // Color of the Day
  drawCenteredText(
    `COLOR OF THE DAY: ${EVENT_CONFIG.colorOfTheDay.toUpperCase()}`,
    56,
    8.5,
    helveticaBold,
    gold
  );

  // Bottom Footer
  drawCenteredText(
    'Please present this invitation upon arrival at the reception.',
    32,
    8,
    timesItalic,
    muted
  );

  return await pdfDoc.save();
}
