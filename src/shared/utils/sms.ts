/** An sms: link that opens the phone's messages app with the text filled in. */
export const smsHref = (phone: string, body?: string) =>
    body ? `sms:${phone}?body=${encodeURIComponent(body)}` : `sms:${phone}`
