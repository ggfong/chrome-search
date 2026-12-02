# Search

[简体中文](README.md)

A Chrome extension for searching multiple sites from the browser toolbar. It comes with Bilibili, YouTube, and GitHub, and you can add your own sites.

## Install

1. Download and extract this repository, or clone it with Git.
2. Open `chrome://extensions` in Chrome and turn on **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`.
4. Open Chrome's Extensions menu and pin **搜索**.

## Use

- Enter a keyword and click a site to open its search results in a new tab. Press Enter in the input field to search the first site in the list.
- Leave the input empty and click a site to open its homepage.
- Right-click the extension icon and choose **Options** to add, edit, delete, or reorder sites. Changes are saved automatically in the current Chrome profile.
- To add a site, put `%s` where the keyword belongs in its search URL. For example, use `https://www.google.com/search?q=%s` for Google.

## Screenshots

### Search popup

<img src="docs/images/search-popup.png" width="320" alt="Search popup showing the keyword field and the Bilibili, YouTube, and GitHub buttons">

### Options page

<img src="docs/images/search-options.png" width="820" alt="Options page showing site names, search URL templates, and reorder buttons">
