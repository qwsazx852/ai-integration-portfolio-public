# 歷史技術作品

此區只呈現既有個人專案的原始程式、匿名化工作流結構及歷史成果。不同來源以明確標籤區分，不將後續展示當成當年程式。

## Sherry 智慧助理

![既有 n8n 工作流拓樸](sherry/workflow.svg)

2026 年 1 月的既有個人 LINE 助理匯出含 17 個節點（含 1 個註解節點及 17 條有向連線）。匿名化結構的節點類型及每條連線均與原始 GitHub 版本一致。

- [歷史 LINE 助理拓樸](sherry/workflow-topology.json)：結構投影，不是可直接匯入的原始設定。
- [Sherry 歷史架構與功能發展](sherry/drive-history.md)
- [求職獵人：2026 年 2 月原始工作流結構](sherry/job-hunter-20260203-topology.json)：保留 11 個節點及 10 條有向連線，移除設定及識別資訊，不可直接匯入。

## MATLAB 與工業工程

- [正式碩士論文研究內容](matlab/masters-thesis.md)
- [MATLAB 原始程式選集](matlab/README.md)：16 支 GA、PSO、ACO、Hypervolume 研究函式。
- [完整歷史 MATLAB 原始程式索引](matlab/thesis-code-index.md)：123 份歷史 .m 路徑與來源 Git blob 一致；不同研究版本應分開。
- [既有 Python 基因演算法工具](optimization/ga_utils.py)
- [既有 Python 多目標最佳化工具](optimization/multi_objective_utils.py)
- [既有 Python／FastAPI 拆裝研究應用](matlab/python-disassembly-web.md)

上述 MATLAB 函式與 Python 工具均源自 2026 年 1 月個人歷史 GitHub 儲存庫，並非此次重新生成。部分 MATLAB 檔案以便於閱讀的文字版本呈現，原始編碼與完整版本以歷史研究儲存庫為準。

## 個人桌面排程

- [Personal Scheduler 原始設計與技術架構](personal-scheduler/README.md)
- [原始本機儲存模組](personal-scheduler/local_db.ts)：歷史本機程式收錄，並非完整應用程式。

[歷史程式來源索引](source-index.md) · [返回作品集首頁](../README.md)
