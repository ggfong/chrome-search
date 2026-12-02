export const defaultPlatforms = [
  { name: '哔哩哔哩', url: 'https://search.bilibili.com/all?keyword=%s' },
  { name: 'YouTube', url: 'https://www.youtube.com/results?search_query=%s' },
  { name: 'GitHub', url: 'https://github.com/search?q=%s' },
];

export async function loadPlatforms() {
  const { platforms } = await chrome.storage.local.get({ platforms: defaultPlatforms });
  return platforms;
}

export function parseSearchTemplate(template) {
  if (!/^https?:\/\//i.test(template)) return null;

  try {
    const url = new URL(template);
    if (url.username || url.password) return null;
    return [url.pathname, url.search, url.hash].some(part => part.includes('%s')) ? url : null;
  } catch {
    return null;
  }
}
