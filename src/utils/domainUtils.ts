// src/utils/domainUtils.ts

/**
 * Checks if the current domain matches any of the provided domains
 * 
 * @param domains Array of domains to check against
 * @returns boolean indicating if current domain matches any in the list
 */
export const isDomain = (domains: string[]): boolean => {
  const hostname = window.location.hostname;
  return domains.some(domain => 
    hostname === domain || 
    hostname === `www.${domain}`
  );
};

/**
 * Domains for the different sites
 */
export const DOMAINS = {
  AYUDA_PATAGONIA: ['ayudapatagonia.ar', 'ayudapatagonia.replit.app'],
  COMO_AYUDAR: ['comoayud.ar', 'comoayudar.replit.app'],
  // Add other domains as needed
};

/**
 * Returns the current domain type
 */
export const getCurrentDomainType = (): 'patagonia' | 'comoayudar' | 'other' => {
  if (isDomain(DOMAINS.AYUDA_PATAGONIA)) {
    return 'patagonia';
  } else if (isDomain(DOMAINS.COMO_AYUDAR)) {
    return 'comoayudar';
  } else {
    return 'other'; // Development or unknown domain
  }
};