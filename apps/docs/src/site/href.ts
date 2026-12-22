/** Turns a site path such as "components/button/" into a link under the Pages base path. */
export const href = (path = "") => `${import.meta.env.BASE_URL}${path}`;

export const REPO_URL = "https://github.com/24Skater/steward-brand";
