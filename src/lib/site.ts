/** Client workspace. Flip CLIENT_PORTAL_READY to true once https://winatscale.app completes TLS. */
export const CLIENT_PORTAL_URL = "https://winatscale.app";
export const CLIENT_PORTAL_READY = false;

export const clientLoginLink = CLIENT_PORTAL_READY
  ? { href: CLIENT_PORTAL_URL, label: "Client Login" }
  : { href: "/#walkthrough", label: "Client Login" };
