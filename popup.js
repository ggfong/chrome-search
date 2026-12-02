import { loadPlatforms, parseSearchTemplate } from './platforms.js';

const sites = new Map([
  ['search.bilibili.com', { icon: 'icons/bilibili.ico', homepage: 'https://www.bilibili.com/' }],
  ['www.youtube.com', { icon: 'icons/youtube.ico' }],
  ['github.com', { icon: 'icons/github.svg' }],
]);

const input = document.querySelector('#query');
const status = document.querySelector('#status');
const list = document.querySelector('.platforms');
let opening = false;

async function openPlatform(template, homepage) {
  if (opening) return;

  const query = input.value.trim();
  opening = true;
  status.textContent = '';
  try {
    const url = query ? template.replaceAll('%s', encodeURIComponent(query)) : homepage;
    await chrome.tabs.create({ url });
    window.close();
  } catch {
    status.textContent = '无法打开平台，请重试。';
  } finally {
    opening = false;
  }
}

function renderPlatforms(platforms) {
  for (const platform of platforms) {
    const template = parseSearchTemplate(platform.url);
    if (!template) continue;
    const site = sites.get(template.hostname);
    const homepage = site?.homepage ?? new URL('/', template.origin).href;

    const button = document.createElement('button');
    button.type = 'button';
    const icon = new Image(18, 18);
    icon.alt = '';
    icon.referrerPolicy = 'no-referrer';
    icon.addEventListener('error', () => {
      icon.src = 'icons/search-16.png';
    }, { once: true });
    icon.src = site?.icon ?? new URL('/favicon.ico', template.origin).href;
    button.append(icon);

    const label = document.createElement('span');
    label.textContent = platform.name;
    button.append(label);
    button.addEventListener('click', () => openPlatform(template.href, homepage));
    list.append(button);
  }

  list.hidden = !list.childElementCount;
  if (list.hidden) status.textContent = '还没有搜索平台。右键点击扩展图标，选择「选项」即可添加。';
}

input.addEventListener('input', () => {
  if (!list.hidden) status.textContent = '';
});

input.addEventListener('keydown', event => {
  if (event.key !== 'Enter' || event.isComposing || event.keyCode === 229 || event.repeat) return;

  const firstPlatform = list.firstElementChild;
  if (!firstPlatform || !input.value.trim()) return;

  event.preventDefault();
  firstPlatform.click();
});

try {
  renderPlatforms(await loadPlatforms());
} catch {
  status.textContent = '无法读取搜索平台，请重新打开扩展。';
}
