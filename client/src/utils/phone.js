// Indian mobile number: exactly 10 digits, starting with 6, 7, 8 or 9.
export const PHONE_REGEX = /^[6-9]\d{9}$/;
export const PHONE_PATTERN = '[6-9][0-9]{9}';
export const PHONE_ERROR = 'Enter a valid 10-digit mobile number starting with 6, 7, 8 or 9.';

// Keep only digits and cap at 10 so the field can never hold anything else.
// A pasted "+91 98765 43210", "91 9876543210" or "09876543210" keeps just the 10-digit number.
export const sanitizePhone = (value) => {
  let digits = value.replace(/\D/g, '');
  if (/^\s*\+91/.test(value) || (digits.length === 12 && digits.startsWith('91'))) {
    digits = digits.slice(2);
  } else if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  return digits.slice(0, 10);
};

export const isValidPhone = (value) => PHONE_REGEX.test(value);
