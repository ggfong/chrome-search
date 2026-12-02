# 搜索

[English](README.en.md)

一个 Chrome 扩展，用来从工具栏快速搜索多个平台。

## 安装

1. 下载并解压本仓库，或使用 Git 克隆。
2. 在 Chrome 地址栏打开 `chrome://extensions`，开启「开发者模式」。
3. 点击「加载已解压的扩展程序」，选择包含 `manifest.json` 的文件夹。
4. 在 Chrome 的扩展程序菜单里固定「搜索」。

## 使用

- 输入关键词后点击平台，会在新标签页打开搜索结果。按回车会搜索列表第一项。
- 输入框留空时，点击平台会打开该平台的首页。
- 右键点击扩展图标，选择「选项」，可以添加、编辑、删除平台和调整顺序。改动会自动保存在当前浏览器中。
- 自定义搜索网址时，用 `%s` 代表关键词，例如 `https://www.google.com/search?q=%s`。

## 运行截图

### 搜索弹窗

<img src="docs/images/search-popup.png" width="320" alt="搜索弹窗，显示关键词输入框和哔哩哔哩、YouTube、GitHub 三个平台">

### 设置页

<img src="docs/images/search-options.png" width="820" alt="搜索设置页，显示平台名称、搜索网址和排序按钮">
