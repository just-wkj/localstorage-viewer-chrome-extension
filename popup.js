// DOM 元素
const keyInput = document.getElementById('keyInput');
const fetchBtn = document.getElementById('fetchBtn');
const result = document.getElementById('result');
const copyBtn = document.getElementById('copyBtn');
const status = document.getElementById('status');
const autoFetch = document.getElementById('autoFetch');

// 显示状态消息
function showStatus(message, type = 'success') {
  status.textContent = message;
  status.className = `status ${type}`;
  setTimeout(() => {
    status.className = 'status';
  }, 2000);
}

// 获取 localStorage
async function fetchLocalStorage() {
  const key = keyInput.value.trim();

  if (!key) {
    showStatus('请输入 localStorage 的 key', 'error');
    return;
  }

  try {
    // 获取当前活跃的标签页
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (!tab?.url) {
      showStatus('无法获取当前页面信息', 'error');
      return;
    }

    // 检查是否是 chrome:// 或受限页面
    if (tab.url.startsWith('chrome://') || tab.url.startsWith('chrome-extension://')) {
      result.value = '无法在 Chrome 系统页面中使用此扩展';
      showStatus('不支持当前页面', 'error');
      return;
    }

    // 在页面中执行脚本获取 localStorage
    const response = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: (key) => {
        return localStorage.getItem(key);
      },
      args: [key]
    });

    const value = response[0]?.result;

    if (value === null) {
      result.value = '';
      result.classList.add('empty');
      showStatus(`未找到 key: "${key}"`, 'error');
    } else {
      result.value = value;
      result.classList.remove('empty');
      showStatus('获取成功！', 'success');
    }

  } catch (error) {
    result.value = '';
    console.error('获取 localStorage 失败:', error);
    showStatus(`获取失败: ${error.message}`, 'error');
  }
}

// 复制到剪贴板
async function copyToClipboard() {
  const text = result.value;

  if (!text || result.classList.contains('empty')) {
    showStatus('没有可复制的内容', 'error');
    return;
  }

  try {
    await navigator.clipboard.writeText(text);
    showStatus('已复制到剪贴板！', 'success');
  } catch (error) {
    // 降级方案
    result.select();
    document.execCommand('copy');
    showStatus('已复制到剪贴板！', 'success');
  }
}

// 事件监听
fetchBtn.addEventListener('click', fetchLocalStorage);
copyBtn.addEventListener('click', copyToClipboard);

// 回车键触发获取
keyInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    fetchLocalStorage();
  }
});

// 自动获取设置
autoFetch.addEventListener('change', (e) => {
  chrome.storage.local.set({ autoFetch: e.target.checked });
});

// 初始化
chrome.storage.local.get(['autoFetch', 'lastKey'], (data) => {
  if (data.autoFetch !== undefined) {
    autoFetch.checked = data.autoFetch;
  }
  if (data.lastKey) {
    keyInput.value = data.lastKey;
  }

  // 如果开启自动获取，则自动获取一次
  if (autoFetch.checked) {
    fetchLocalStorage();
  }
});

// 保存最后一次使用的 key
keyInput.addEventListener('input', () => {
  chrome.storage.local.set({ lastKey: keyInput.value });
});
