export const EMAIL = 'contact@ascendantcareer.com';
export const MAILTO = 'mailto:contact@ascendantcareer.com';
export const LINKEDIN = 'https://www.linkedin.com/in/vickotty/';
export const FOUNDER_NAME = 'Victor O.';
export const FOUNDER_ROLE = 'Founder & Career Strategy Consultant';

export const WHATSAPP_NUMBER = '16184406067';
export const WHATSAPP_ENABLED = WHATSAPP_NUMBER.replace(/\D/g, '').length >= 10;
export const WA_LINK = WHATSAPP_ENABLED ? 'https://wa.me/' + WHATSAPP_NUMBER.replace(/\D/g, '') : '';
export const WA_DISPLAY = '+1 618 440 6067';

export const FORM_ENDPOINT = 'https://formsubmit.co/ajax/' + EMAIL;
