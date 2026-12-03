# Personal Scheduler｜個人桌面日曆與排程應用

## 問題與歷史使用

希望能將個人事件、日曆與時間管理整合至容易操作的桌面工具，而不必每次開啟多個網頁。這是 2026 年 1 月透過 Antigravity 協作實作的個人應用，使用者已確認本人實際使用。Mac 仍安裝 Personal Scheduler 0.1.3，另有 Windows/macOS 版本的歷史封裝。

## 原始技術架構

```mermaid
flowchart TD
 A[Electron 桌面視窗] --> B[Next.js 與 React 介面]
 B --> C[日曆及自然語言功能]
 C --> D[日曆 API 路由]
 C --> E[本機事件儲存]
 D --> F[Google Calendar 整合]
 A --> G[桌面前置介面與模型處理]
```

原始專案 0.1.3 的 package.json、已安裝封裝及原始程式目錄吻合，包含 Electron、Next.js、React、Google API、日期與重複事件相關套件。保留各元件的實際職責；不公開設定、內部參數、憑證、事件資料或可能內嵌金鑰的完整檔案。

| 原始程式 | 實作範圍 |
|---|---|
| app/page.tsx | 主介面、事件與日曆使用者互動 |
| app/api/calendar/route.ts | 日曆事件查詢／建立／刪除路由 |
| app/api/calendars/route.ts | 日曆清單查詢 |
| app/api/translate/route.ts | 文字轉換相關 API |
| electron/main.js、preload.js、ai_handler.js | 桌面視窗、前置橋接、AI 處理 |
| lib/calendar.ts | Calendar API 封裝與事件管理 |
| lib/local_db.ts | 本機 JSON 事件保存、讀取、刪除 |

## 原始程式

[原始本機事件儲存模組](local_db.ts)：負責個人事件的存取與刪除。

[返回排程與最佳化作品](../../case-studies/06-scheduling.md)
