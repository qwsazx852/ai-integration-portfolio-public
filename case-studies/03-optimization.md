# 工業工程演算法與裝配線平衡

## 研究與工程背景

正式碩士論文「以雙目標規劃求解選擇性拆裝與中止點之設計」已[獨立整理](../historical-exhibits/matlab/masters-thesis.md)。本頁另呈現相關歷史演算法、裝配線平衡；裝配線平衡為獨立研究案例。

工業工程碩士研究以選擇性拆解及中止點規劃為題，將回收利潤及碳足跡定義為雙目標，建立求解流程與限制條件。碩士期間自行編寫 MATLAB 演算法，而非單純套用模板；包含函式拆分、演化流程及實驗比較。後續有 Python 轉化專案，涵蓋產線平衡及選擇性拆解等問題。

## 技術

GA、PSO、ACO、NSGA-II 等啟發式方法；前置限制、編碼、演化運算、Pareto 非支配解及近似超體積指標（Hypervolume）。

## MATLAB 原始研究實作

[查看 16 支原始 MATLAB 函式](../historical-exhibits/matlab/README.md)。包含交配、變異、前置關係修復、適應值、粒子更新、蟻群狀態轉換與多目標抽樣評估，。

## 原始研究技術深度與歷史結果

[原始 MATLAB 研究、演算法主程式、模型限制與歷史資料](../historical-exhibits/matlab/research-evidence.md) 整理實際歷史的 Buxey 29 工序、印表機 52 零件、釘書機 18 零件等案例，並由原始主程式追溯解的編碼、限制修復、迭代方法及雙目標計算。保留的印表機四組各十個數值也重新計算了平均、中位數和範圍，未將其包裝成新實驗或所有方法優越的結論。

## 既有演算法程式

- [GA 交配、變異及前置順序修復](../historical-exhibits/optimization/ga_utils.py)
- [帕累托前緣與超體積指標](../historical-exhibits/optimization/multi_objective_utils.py)

## 從研究到應用：Python／FastAPI 網頁

[2026 年 1 月既有雙目標拆裝網頁](../historical-exhibits/matlab/python-disassembly-web.md) 將 MATLAB 研究延伸為 AI 協作開發的互動式求解工具。原程式提供六種演算法、參數選擇、收斂與 Pareto 圖；附原始 API 實際重跑結果。

## 我的研究與評估方法

在原始研究中，問題不是單純縮短工時，而是同時評估經濟效益與碳足跡，兩目標可能相互衝突。我以工序及前置關係表達可行性，透過編碼、搜尋算子與修復處理候選解，再比較非支配解及超體積指標。16 支 MATLAB 函式提供原始實作證據；[正式論文各案例結果與完整原始 MATLAB 程式索引](../historical-exhibits/matlab/masters-thesis.md)另頁呈現，避免與單目標裝配線展示混淆。

[返回作品集首頁](../README.md)
