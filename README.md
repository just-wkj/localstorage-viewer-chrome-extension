# LocalStorage Viewer

一个简单实用的 Chrome 浏览器扩展，方便快速查看当前页面的 localStorage 数据。

## 功能特性

- 快速获取当前页面任意 localStorage 的值
- 支持自定义 key 名称
- 一键复制结果到剪贴板
- 打开弹窗自动获取（可选）
- 自动记忆上次使用的 key
- 简洁美观的界面设计

## 安装方法

### 方式一：从源码安装

1. 下载或克隆此仓库到本地
2. 打开 Chrome 浏览器，访问 `chrome://extensions/`
3. 开启右上角的「开发者模式」
4. 点击「加载已解压的扩展程序」
5. 选择项目文件夹
6. 安装完成！



## 使用说明

1. 访问任意网页
2. 点击浏览器工具栏中的扩展图标
3. 输入要查看的 localStorage key（默认为 `Access-Token`）
4. 点击「获取」按钮或按回车键
5. 结果将显示在下方文本框中
6. 点击「复制」按钮可快速复制结果

## 技术栈

- Manifest V3
- Vanilla JavaScript
- Chrome Scripting API
- Chrome Storage API

## 开发

```bash
# 克隆仓库
git clone https://github.com/just-wkjlocalstorage-viewer-chrome-extension.git

# 进入项目目录
cd localstorage-viewer-chrome-extension

# 在 Chrome 中加载扩展
# chrome://extensions/ -> 开发者模式 -> 加载已解压的扩展程序
```

## 截图

![使用示例](screenshot.png)

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！

## 作者

[just-wkj](https://github.com/just-wkj)

---

⭐ 如果这个项目对你有帮助，请给个 Star 支持一下！
