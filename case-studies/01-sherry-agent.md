# Sherry｜多工具智慧助理（AI 代理系統）

**技術：** n8n · LINE · Node.js · LangGraph · LangChain · FastAPI · SQLite · ChromaDB

自 2025 年 11 月起，我開發 Sherry，讓自己能在熟悉的 LINE 對話中使用行事曆、搜尋、記帳、排班及求職等工具。重點不是把所有功能放進同一個提示詞，而是讓助理依需求選擇工具、保留必要記憶，並把執行結果回到對話中。

![Sherry 歷史系統架構](../historical-exhibits/sherry/sherry-system-architecture.svg)

## 我的設計決策

- 先用 n8n 串接既有服務，將訊息入口、模型、工具、記憶與回覆分開，後續才發展 Node.js 及 Python 原型。
- 將 LINE 與 Web 的共用狀態拆離各自通道，避免一套助理維護兩份記憶。
- 將工具操作區分為讀取、寫入及錯誤處理，讓執行過程可以追溯，不讓未知需求直接觸發操作。
- 擴展附件與模型工具時，針對子程序缺少終端介面造成的卡住問題，歷史開發紀錄顯示改採 PTY 封裝，完成一次收圖分析及回覆。

## 歷史作品與演進

![既有 LINE 助理工作流](../historical-exhibits/sherry/workflow.svg)

| 階段 | 功能與成果 |
|---|---|
| n8n 工作流 | LINE 訊息、Gemini、記憶、日曆及試算表等工具；後續擴充語音、排班與維運備份。 |
| 2026 年 1 月備份 | 八個工作流有歷史執行紀錄，799 筆成功、114 筆錯誤（工作流級狀態，非獨立請求或工具正確率）。 |
| Python 原型 | LangGraph 狀態流程、FastAPI API、ChromaDB 與容器設定。另探索 PDF、Gemini、Pinecone 的 RAG 文件處理。 |
| Node.js 原型 | 跨通道訊息、共用記憶、工具路由和附件處理；具備跨通道工作流與附件處理。 |
| 2026 年 6 月語音介面 | 另建瀏覽器語音助理原型，將語音辨識、聊天服務、語音回覆與動畫角色分離，並增加記憶相關性篩選。原始前後端程式與 6 月 6–10 日版本歷史保留。 |

[原始工作流拓樸](../historical-exhibits/sherry/workflow-topology.json) · [歷史版本與發展時間線](../historical-exhibits/sherry/drive-history.md) · [八個模組及執行紀錄](../historical-exhibits/sherry/n8n-20260131-evidence.md) · [Python、Docker、RAG 原始技術索引](../historical-exhibits/sherry/antigravity-source-evidence.md)

其中，[求職獵人](02-job-hunter.md) 由我實際用於職缺整理和評分，協助找到目前的外包工作。Python 智慧助理與檢索增強生成（RAG） 則屬開發原型，以原型開發呈現。

[返回作品集首頁](../README.md)
