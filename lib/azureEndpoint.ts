/** Parse the operator-selected Azure base URL before loading a credential or starting a job. */
export function azureEndpoint(value: unknown): string | null {
  if (typeof value !== "string" || !/^https:\/\//i.test(value.trim())) return null;
  try {
    const url = new URL(value.trim());
    if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash) return null;
    const path = url.pathname.replace(/\/+$/, "").replace(/\/openai$/i, "");
    return url.origin + path;
  } catch {
    return null;
  }
}

export const invalidAzureEndpoint = "Configure a valid HTTPS Azure base URL without credentials, query parameters, or a fragment.";
