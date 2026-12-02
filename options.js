import { defaultPlatforms, loadPlatforms, parseSearchTemplate } from './platforms.js';

const editor = document.querySelector('#editor');
const list = document.querySelector('#platforms');
const template = document.querySelector('#platform-row');
const empty = document.querySelector('#empty');
const status = document.querySelector('#status');
const add = document.querySelector('#add');
const lastValid = new WeakMap();
let savedSnapshot;
let saveQueue = Promise.resolve();
let revision = 0;

function addRow(platform) {
  const row = template.content.firstElementChild.cloneNode(true);
  const name = row.querySelector('[name="name"]');
  if (platform) {
    name.value = platform.name;
    row.querySelector('[name="url"]').value = platform.url;
    lastValid.set(row, platform);
  }
  list.append(row);
  return name;
}

function updateListControls() {
  empty.hidden = list.childElementCount > 0;
  for (const row of list.children) {
    row.querySelector('[data-move="up"]').disabled = !row.previousElementSibling;
    row.querySelector('[data-move="down"]').disabled = !row.nextElementSibling;
  }
}

function renderRows(platforms) {
  list.replaceChildren();
  for (const platform of platforms) addRow(platform);
  updateListControls();
}

function savePlatforms() {
  const platforms = [];
  let incomplete = false;
  for (const row of list.children) {
    const name = row.querySelector('[name="name"]').value.trim();
    const url = parseSearchTemplate(row.querySelector('[name="url"]').value.trim());
    if (name && url) lastValid.set(row, { name, url: url.href });
    else incomplete = true;

    const valid = lastValid.get(row);
    if (valid) platforms.push(valid);
  }

  const snapshot = JSON.stringify(platforms);
  const requestedRevision = ++revision;
  saveQueue = saveQueue.then(async () => {
    if (requestedRevision !== revision) return;

    let message = incomplete
      ? '请填写平台名称和包含 %s 的 HTTP 或 HTTPS 网址。未填完整的改动暂未保存。'
      : '已自动保存。';
    try {
      if (snapshot !== savedSnapshot) {
        await chrome.storage.local.set({ platforms });
        savedSnapshot = snapshot;
      }
    } catch {
      message = '自动保存失败。再次修改时会重试。';
    }
    if (requestedRevision === revision && status.textContent !== message) status.textContent = message;
  });
}

add.addEventListener('click', () => {
  addRow().focus();
  updateListControls();
  savePlatforms();
});

document.querySelector('#restore').addEventListener('click', () => {
  if (!window.confirm('确定恢复默认平台吗？确认后会替换当前列表并自动保存。')) return;

  renderRows(defaultPlatforms);
  savePlatforms();
});

list.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;

  const row = button.closest('.platform');
  if (button.matches('.remove')) {
    const name = row.querySelector('[name="name"]').value.trim();
    const platform = name ? `「${name}」` : '这个平台';
    if (!window.confirm(`确定删除${platform}吗？确认后会自动保存。`)) return;

    const neighbor = row.nextElementSibling ?? row.previousElementSibling;
    row.remove();
    updateListControls();
    savePlatforms();
    (neighbor?.querySelector('input') ?? add).focus();
    return;
  }

  const moveUp = button.dataset.move === 'up';
  const neighbor = moveUp ? row.previousElementSibling : row.nextElementSibling;
  if (!neighbor) return;

  if (moveUp) neighbor.before(row);
  else neighbor.after(row);
  updateListControls();
  savePlatforms();
  (button.disabled ? row.querySelector('[data-move]:enabled') : button).focus();
});

list.addEventListener('input', event => {
  if (!event.isComposing) savePlatforms();
});
list.addEventListener('compositionend', savePlatforms);

try {
  const platforms = await loadPlatforms();
  renderRows(platforms);
  savedSnapshot = JSON.stringify(platforms);
  editor.disabled = false;
} catch {
  status.textContent = '无法读取搜索平台，请重新加载此页。';
}
