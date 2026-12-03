# 選擇性拆裝研究的 Python 網頁應用（2026 年 1 月）

碩士研究原先以 MATLAB 撰寫演算法；後續以 AI 協作將求解功能帶入 Python 與 FastAPI，使用者可在網頁選擇演算法、設定族群數與迭代次數，並查看收斂曲線和 Pareto 解。這讓研究方法從單次腳本執行延伸為可操作的比較介面。

歷史版本：2026-01-09，commit `d12f14cc69931adb18b6e9be6e77bf08f0985bb0`。[公開原始 repository](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio)（README 與技術文件已校正；原研究與後續 AI 協作分開）。原架構由 `static/disassembly.html`、`app/routers/disassembly.py` 與獨立求解器構成。

## 架構

```mermaid
flowchart LR
 A[網頁參數與演算法選擇] --> B[FastAPI 路由]
 B --> C[六種 Python 求解器]
 C --> D[雙目標與非支配解]
 D --> E[JSON 結果]
 E --> F[收斂曲線與 Pareto 圖]
```

## 歷史程式實際重跑

在獨立暫存環境，以原始 commit 的程式、釘書機資料及 FastAPI TestClient 執行比較路由，沒有改動原專案。固定 Python 與 NumPy 隨機種子 7、族群數 12、10 代、鄰域搜尋起始代 3；HTTP 200，六種方法皆回傳十代歷史和非空前緣。

![原始 API 實際回傳的收斂曲線](python-disassembly-hv.svg)

| 方法 | best-so-far HV | 回傳前緣點數 |
|---|---:|---:|
| PSO+PPX | 0.940 | 5 |
| NSGA-II (True) | 0.916 | 8 |
| NSGA-II (Legacy) | 0.918 | 4 |
| K&G | 0.910 | 4 |
| NPSO | 0.920 | 1 |
| Block-based GA | 0.918 | 4 |

[原始 API 實際輸出 JSON](python-disassembly-result.json)

曲線由本次 API 回傳重新繪製，非原網頁截圖。原路由以累積最大值處理 HV 歷史；最後值不一定是最後一代原始 HV。這是單次小型重跑，不能據此判斷演算法整體優劣，或替代碩論的 20 次實驗；也未執行原網頁的前端與外部 CDN。

[回到碩士論文](masters-thesis.md)
