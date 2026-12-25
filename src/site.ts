export const EMAIL = 'contact@ascendantcareer.com';
export const MAILTO = 'mailto:contact@ascendantcareer.com';
export const LINKEDIN = 'https://www.linkedin.com/in/vickotty/';
export const FOUNDER_NAME = 'Victor O.';
export const FOUNDER_ROLE = 'Founder & Career Strategy Consultant';

/**
 * Official WhatsApp number in international format, digits only.
 * Leave blank until the correct number is supplied. The WhatsApp
 * button, links, and copy stay unpublished while this is empty.
 */
export const WHATSAPP_NUMBER = '';

export const WHATSAPP_ENABLED = WHATSAPP_NUMBER.replace(/\D/g, '').length >= 10;
export const WA_LINK = WHATSAPP_ENABLED ? 'https://wa.me/' + WHATSAPP_NUMBER.replace(/\D/g, '') : '';
export const WA_DISPLAY = WHATSAPP_ENABLED ? WHATSAPP_NUMBER : '';

export const FORM_ENDPOINT = 'https://formsubmit.co/ajax/' + EMAIL;
