# 原始 MATLAB 研究｜模型、求解流程與歷史資料

本頁依原始個人儲存庫的歷史 MATLAB 程式與資料陣列整理，不是新生成的演算法。原始研究目標、程式與後來的 Python 展示分開呈現。原儲存庫含 255 份 .m 及 66 份 .asv，包含重複檔名和不同版本，不能當成獨立演算法數量。本作品集精選的 16 支原始 MATLAB 函式可直接閱讀，另提供下列原始主程式入口。

[正式碩士論文：題名、模型及論文實驗結果](masters-thesis.md)。以下為歷史程式層級的證據，包含碩論及其他相關研究，與最終論文數據分開。

## 一、裝配線平衡（相關演算法實作，非碩論主題）

決策是工序的排列與工作站分配。輸入包含各工序工時、前置關係、節拍；限制為前置關係不可反序、站內工時不超節拍；本例的適應值使用工作站數。

原始 Buxey 測試資料（[GA 主程式](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/ALBP/LB%E7%A8%8B%E5%BC%8F%20%E5%9F%BA%E5%9B%A0Block/LBGA1.m#L12-L27)）有 29 個工序、35 條前置邊、工時總和 324、節拍 41。靜態核對前置圖無循環；容量下限為 ceil(324/41)=8 站，並非本次重新求出的最優解。

| 步驟 | 實作與原始證據 |
|---|---|
| 限制建模 | [LBbn.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/ALBP/LB%E7%A8%8B%E5%BC%8F%20%E5%9F%BA%E5%9B%A0Block/LBbn.m#L8-L29)：由直接後繼建立傳遞後繼關係 |
| 可行順序 | [LBrr1.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/ALBP/LB%E7%A8%8B%E5%BC%8F%20%E5%9F%BA%E5%9B%A0Block/LBrr1.m#L4-L12)：交換修復違反前置關係的候選排列 |
| 目標評估 | [LBss1.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/ALBP/LB%E7%A8%8B%E5%BC%8F%20%E5%9F%BA%E5%9B%A0Block/LBss1.m#L21-L38)：按節拍逐站解碼，實際回傳站數 |
| GA 演化 | [LBGA1.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/ALBP/LB%E7%A8%8B%E5%BC%8F%20%E5%9F%BA%E5%9B%A0Block/LBGA1.m#L5944-L5985)：依站數倒數做輪盤選擇、交配、變異及歷代最小站數記錄 |
| ACO 搜尋 | [LBACS.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/ALBP/LB%E7%A8%8B%E5%BC%8F%20ACO/LBACS.m#L5655-L5705)：費洛蒙、逐蟻建構候選路徑、評分、局部與世代更新 |

## 二、選擇性拆解規劃與雙目標

候選解為拆解順序及中止點；中止點將拆解前綴與保留後綴分開。原始程式使用零件重量、工具、方向、再用、再加工及新件等資料建模。依原始 [利潤／成本計算](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/LBss2.m#L208-L298)、[碳相關項目](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/LBss3.m#L167-L242) 與 [中止點評估](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/LBssR.m#L103-L181)，目標為最大化回收利潤、最小化碳足跡相關估計；成本含拆裝、加工、新件及時間等項目，碳評估含重量、加工及工具／方向所需時間相關項。部分係數在此版本設定為 0，不能宣稱完整生命週期評估（LCA）。

| 歷史方法 | 主程式及既有設定 |
|---|---|
| NSGA-II | [NSGAII.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/NSGAII.m#L3-L23)：印表機 52 零件、62 前置邊；100 個體、1000 代，交配 0.8、變異 0.2 |
| 粒子群 PSO | [PSO_line_balance.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/PSO_line_balance.m#L7-L39)：釘書機 18 零件、20 前置邊；100 × 1000，w=0.8、c1=c2=0.5 |
| PSO 與保留前置關係交配（PPX） | [taxpsonoc.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/taxpsonoc.m#L94-L131)：以候選解引導排列式搜尋及交配 |
| 區塊式基因演算法 | [LBGAASBEND.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84BLOCK/LBGAASBEND.m#L55-L110)：18 零件，100 × 100；分別評估利潤／碳相關目標的族群流程 |

## 三、真實歷史資料陣列與統計重算

原始 [plotbox.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/plotbox.m#L19-L45) 的印表機段落保留四組各十個數值，箱型圖標籤依序是 PSO+PPX、PSO、K&G、NSGA-II。2026-11-29 依其有效資料陣列重新計算下列描述統計（不是重新執行求解器）。[四組原始圖表數值 CSV](historical-printer-values.csv)，按原始陣列順序保留，未當成重跑成果。

| 方法 | 筆數 | 平均值 | 中位數 | 最小–最大 |
|---|---:|---:|---:|---:|
| PSO+PPX | 10 | 0.6433 | 0.6350 | 0.587–0.707 |
| PSO | 10 | 0.6778 | 0.6845 | 0.649–0.692 |
| K&G | 10 | 0.5805 | 0.5715 | 0.506–0.646 |
| NSGA-II | 10 | 0.5531 | 0.5465 | 0.502–0.616 |

PSO+PPX 在該陣列平均高於 K&G 與 NSGA-II，但低於 PSO；尚未核實每筆原始實驗的種子、獨立性及評估設定，不能直接宣稱統計顯著或所有案例皆勝出。原始 [hypervolumetwo.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/hypervolumetwo.m#L46-L54) 使用單點的抽樣支配比例，而非標準 Pareto 集所有支配區域聯集之精確 Hypervolume。應清楚區分此歷史評估分數與後續標準多目標評估方法。

## 四、如何閱讀與重現

- [精選 MATLAB 原始函式](README.md)，完整版本位於原個人儲存庫 [matlab_legacy](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/tree/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy)。
- 主程式包含硬編碼資料、具同名函式的多版本；應在各自原始資料夾運行，保留檔名，先確認版本及輸入資料，而非混合執行。
- 此次系統未找到 MATLAB／Octave 執行工具，未重跑求解實驗；數值是歷史陣列的重算。後續需固定亂數種子、確認完整輸入、重跑各方法並驗證輸出的前置限制、目標及重現差異。

[案例與研究摘要](../../case-studies/03-optimization.md) · [回到首頁](../../README.md)
