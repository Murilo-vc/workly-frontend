function base64urlDecode(str) {
  // Convert from base64url to base64
  str = str.replace(/-/g, '+').replace(/_/g, '/');
  // Pad string length to multiple of 4
  const pad = str.length % 4;
  if (pad) str += '='.repeat(4 - pad);
  // Decode
  const decoded = atob(str);
  try {
    // Handle UTF-8 characters
    return decodeURIComponent(escape(decoded));
  } catch {
    return decoded;
  }
}

export const decodeJwt = (token) => {
  const parts = token.split('.');
  if (parts.length !== 3) throw new Error('Invalid JWT');
  const payload = JSON.parse(base64urlDecode(parts[1]));
  return payload;
}
