import QRCode from 'qrcode';

export interface QRCodeData {
  eventName: string;
  guestId: string;
  guestName: string;
}

/**
 * Generates the standardized QR payload string.
 * Keeps payload minimal and elegant as specified:
 * Event name, Guest ID, Guest name.
 * Excludes private data such as phone or email.
 */
export function createQRPayload(guestId: string, guestName: string, eventName = 'Fabulous Funmi @ 60'): string {
  return `${eventName}\nGuest ID: ${guestId}\nGuest: ${guestName}`;
}

/**
 * Generates a PNG Data URL or buffer of the QR code.
 * Formatted with crisp contrast for print and screen.
 */
export async function generateQRCodeDataUrl(payload: string): Promise<string> {
  return await QRCode.toDataURL(payload, {
    errorCorrectionLevel: 'M',
    margin: 1,
    width: 320,
    color: {
      dark: '#145A45', // Emerald
      light: '#FFFFFF',
    },
  });
}

/**
 * Generates raw PNG buffer for embedding in PDF documents.
 */
export async function generateQRCodeBuffer(payload: string): Promise<Buffer> {
  return await QRCode.toBuffer(payload, {
    errorCorrectionLevel: 'M',
    margin: 1,
    width: 320,
    color: {
      dark: '#145A45', // Emerald
      light: '#FFFFFF',
    },
  });
}
