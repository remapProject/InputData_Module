export const BASE_API_URL =
  import.meta.env.VITE_API_URL || "http://domain";
export const ANALYSIS_API_URL = `${BASE_API_URL}/api/analyses`;
export const COLLECTIONS_API_URL = `${BASE_API_URL}/api/collections`;
export const SHARED_LINKS_API_URL = `${BASE_API_URL}/api/shared-links`;
export const AUTH_API_URL = `${BASE_API_URL}/api/auth`;
export const REPORT_API_URL = `${BASE_API_URL}/report`