const GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbzOCEjlBOkstShveVk9E_bDU2_99SmlC3UWznAlQ77v29jDH5UvNWngHTGqGHyPNc5_/exec';

export type Enquiry = {
  firstName: string;
  product: string;
  email: string;
  phone: string;
  company: string;
  message: string;
};

export type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

/**
 * Sends an enquiry to the team's Google Script. Rejects when the request can't leave the browser;
 * `no-cors` hides the script's own reply, so an error inside the script can't be seen here.
 */
export async function sendEnquiry(enquiry: Enquiry): Promise<void> {
  await fetch(GOOGLE_SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(enquiry).toString(),
  });
}
