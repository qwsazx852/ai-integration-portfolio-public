# 碩論歷史 MATLAB 原始程式索引

原始來源：Mac 研究室資料的四個歷史 MATLAB 專案，與既有個人 GitHub 原始儲存庫逐檔 Git blob 比對。以下 123 份 .m 全數一致（90 個不同 blob），原檔未變更。只收錄已確認同一內容的研究程式位置，不收錄第三方 PlatEMO、論文全文、暫存、私人資料或公司資料。本頁提供每份原始程式的直接入口，並提供已公開的 [MATLAB 歷史原始程式](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/tree/main/matlab_legacy) 作為完整來源。此為歷史版本集合，尚未核對每份與最終論文 20 次實驗的精確版本關係。

## 演算法與入口

| 來源資料夾 | 檔數 | 候選入口 | 對應研究 |
|---|---:|---|---|
| BGA拆組K&G | 36 | LBGA.m、NSGAII.m、allLBGA.m | K&G、NSGA-II、多目標適應值與 PPX |
| BGA拆組NPSO | 23 | PSO_line_balance.m | 多目標 PSO 與適應值 |
| BGA拆組pso柏拉圖版本 | 33 | taxpsonoc.m、PSO_line_balance.m | PSO+PPX 與 Pareto 候選、偏好 |
| smith | 31 | SmithGAs.m | Smith 單目標對照 |

靜態核對候選入口中的同資料夾函式引用：K&G/NSGA-II 包含 LBbn、LBrr1、LBss2、LBss3、LBssR、Rmetric、direction、hypervolume、ppx 等；PSO 含 PSO_ALBP01、fitness、pso_anser、pso_samedifference；PSO+PPX 另外含 ppx、taxlbss；Smith 含 LBssR2、hypervolume2、ppx。此為直接函式名靜態掃描，可能包含重新定義或資料索引；不是所有動態依賴、MATLAB 工具箱或執行路徑都完成驗證。

每個資料夾須保持獨立。不同版本存在相同檔名，不能全部加入同一 MATLAB path。此次 Mac 與 Windows 都未找到 MATLAB／Octave 執行工具，無法重跑或保證完整依賴；後續應以正式論文參數、固定種子、原始資料及獨立驗證器逐一驗證。

## 完整來源檔案清單

### BGA拆組K&G

[開啟原始完整資料夾](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/tree/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G)

| 原始函式或腳本 | Git blob |
|---|---|
| [Dsave.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/Dsave.m) | `7a2d364c39290002a07ec867080bb3bd93d6f6a1` |
| [LBGA.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/LBGA.m) | `13d0d2b5b46b2c3f085efff016636dfd35b1396c` |
| [LBUN.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/LBUN.m) | `ce21357f5608d648d2c30fb2486e394ff8f02f8d` |
| [LBa.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/LBa.m) | `6986f8be22b792eb4f9e9629fbbbe2be5497d1d4` |
| [LBa01.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/LBa01.m) | `8089b9c1b836106f228dcb521bd06921c3635b45` |
| [LBa2.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/LBa2.m) | `7f344809fd97f4c00417e73bb9fe5ae795456d61` |
| [LBb.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/LBb.m) | `d39e6c0521124528cbc8588b96d8d63fce8f30d7` |
| [LBb01.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/LBb01.m) | `be235dfb4a99c7639f6a6ec8f28d41d1051647d7` |
| [LBb2.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/LBb2.m) | `6692b9b548f699f6bfdf33b4a13b5910689b4865` |
| [LBb222.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/LBb222.m) | `00dca775c8f964771e9234bff1231f7897d9e26e` |
| [LBb3.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/LBb3.m) | `8b82df4416b9c980ef12e222f379661bb54f6396` |
| [LBbn.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/LBbn.m) | `d73d36516b7be3ae66b09deffb8f7993c5840837` |
| [LBcc.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/LBcc.m) | `4d585fb414f6d031e9c047d44df8f960f9bf2ff4` |
| [LBrr1.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/LBrr1.m) | `91aea8057d1cfc4c56418f04522c33cd9fdc49e8` |
| [LBss1.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/LBss1.m) | `844d39527471b6e6d3321bea74c5f14ff300000b` |
| [LBss2.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/LBss2.m) | `e55f7573f82f76e770d66a898bdbb0a55388d843` |
| [LBss3.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/LBss3.m) | `1d5783cf9432423bc676c747d7a59d4e8cb3d890` |
| [LBss4.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/LBss4.m) | `51393334db8fa79e62dc5103740cf3067037b476` |
| [LBssR.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/LBssR.m) | `237f0825cd3167ad0a5d3f4b5a7febd21eefe090` |
| [NSGAII.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/NSGAII.m) | `f25b1128e36ce97a040f2ada31296f951d0a5bcc` |
| [PLOTT.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/PLOTT.m) | `120316cc48ec13767f5ec4878d2f80c8e27ebc0f` |
| [Rmetric.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/Rmetric.m) | `a122c3bdbb81455d8ef8dcee79f045bfcda2bfdd` |
| [act.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/act.m) | `931176a1bb630af42dfc17450435d51ad457519a` |
| [allLBGA.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/allLBGA.m) | `b439b58ca81903572394872f69f8619ac50bbbdf` |
| [calculateCrowdingDistance.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/calculateCrowdingDistance.m) | `2afb854ec6b4a4a463a5b44e4c3e0b00226cf8a5` |
| [cown.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/cown.m) | `004e8f0a0ab955799e764c7763a3f5e90ef5912c` |
| [crossoverboxplot.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/crossoverboxplot.m) | `96e05bf0df3102bc3e0e739fc7cf080cdd73f551` |
| [direction.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/direction.m) | `d8b5d05b370779c105a7f3de0974690eadd11109` |
| [hypervolume.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/hypervolume.m) | `eb59691b06d7360692c9a1fa239eb429c158d4ee` |
| [p.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/p.m) | `067defad680434f511d5e28c951961868220b7f5` |
| [parajim.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/parajim.m) | `4f26f2e57e200fd3239aea54578b881bd1144d08` |
| [plotbox.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/plotbox.m) | `837be4074135ae1060ef29d7bd4fa04f641b013a` |
| [ppx.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/ppx.m) | `7b51e5ad00edc530e4927e7ebbb313a2b00494bd` |
| [ppx2.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/ppx2.m) | `187f91afbd5b87e3191543d6e3f51e6ff902feee` |
| [taxlbss.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/taxlbss.m) | `8dc09e80a1f17ed3ce2d1d2f6a8da0b7bc93a3c1` |
| [untitled2.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84K%26G/untitled2.m) | `5fdb017971fb01d82dc7e13e1d84f6b252714bb2` |

### BGA拆組NPSO

[開啟原始完整資料夾](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/tree/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO)

| 原始函式或腳本 | Git blob |
|---|---|
| [LBb2.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/LBb2.m) | `6692b9b548f699f6bfdf33b4a13b5910689b4865` |
| [LBb222.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/LBb222.m) | `3d25245bd54b78d0d60043c7988694aee3555c5f` |
| [LBbn.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/LBbn.m) | `d73d36516b7be3ae66b09deffb8f7993c5840837` |
| [LBrr1.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/LBrr1.m) | `91aea8057d1cfc4c56418f04522c33cd9fdc49e8` |
| [LBss1.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/LBss1.m) | `47372483896f6ee764c93ae64bd27bd8bc07e7e3` |
| [LBss2.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/LBss2.m) | `a2b8c0a3b88123e61e401060c12e8fef25f0fb7b` |
| [LBss3.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/LBss3.m) | `618be057654d5d2b984e94bd7b9e27eb8a04cbae` |
| [LBssR.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/LBssR.m) | `f41a9cb4bf20cd9277d8cdf3d374385777b8dd5e` |
| [PSO_ALBP01.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/PSO_ALBP01.m) | `ebe2dffef43b38e4402cfb183037256b81435040` |
| [PSO_line_balance.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/PSO_line_balance.m) | `2b209186c65362b166716a40ad0aaedd3c1f8435` |
| [Rmetric.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/Rmetric.m) | `eef346acf96a5ad93626ceb0b328e3a768d81f9f` |
| [block_pso.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/block_pso.m) | `59681af28ce971bfd31a668bbae55b18f75f95c5` |
| [direction.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/direction.m) | `30fcf46670f225d3889c92717fbbff5715f2dce1` |
| [fitness.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/fitness.m) | `b0b1ba57d00ecf9131466143090753c025398753` |
| [fitness1.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/fitness1.m) | `e40dc3e1711accc50f3afd1bd80d8fb8a694f17b` |
| [fitness2.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/fitness2.m) | `7897051f09717d6c843ac9e28713b4857b1ed9e3` |
| [hypervolume.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/hypervolume.m) | `0b77e5dbd63f7a5b3e7f1d9ef1b87c75ec726ff9` |
| [hypervolumetwo.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/hypervolumetwo.m) | `212f957b2877c8fccb915312ac18ba997f9fb418` |
| [p.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/p.m) | `9cbe4ff721cc0cb24943442796cfe9027fbc51b8` |
| [parajim.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/parajim.m) | `ac0100954c166548aff779c367d6f8a1687833ff` |
| [pso_anser.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/pso_anser.m) | `f25aedc59208fff45423078e9a19fb914e2aeab8` |
| [pso_block_samedifference.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/pso_block_samedifference.m) | `5273deedddbcabef681094679c2a2afe10d90d61` |
| [pso_samedifference.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84NPSO/pso_samedifference.m) | `141b29fda0fb8170ff38ec8b7b02d7acf155709f` |

### BGA拆組pso柏拉圖版本

[開啟原始完整資料夾](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/tree/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC)

| 原始函式或腳本 | Git blob |
|---|---|
| [Dsave.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/Dsave.m) | `7a2d364c39290002a07ec867080bb3bd93d6f6a1` |
| [LBb2.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/LBb2.m) | `6692b9b548f699f6bfdf33b4a13b5910689b4865` |
| [LBb222.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/LBb222.m) | `7908ca9ee2d49d2b77fcd8860e5d61aaa1bbcb2c` |
| [LBbn.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/LBbn.m) | `d73d36516b7be3ae66b09deffb8f7993c5840837` |
| [LBcc.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/LBcc.m) | `4d585fb414f6d031e9c047d44df8f960f9bf2ff4` |
| [LBrr1.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/LBrr1.m) | `91aea8057d1cfc4c56418f04522c33cd9fdc49e8` |
| [LBss1.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/LBss1.m) | `47372483896f6ee764c93ae64bd27bd8bc07e7e3` |
| [LBss2.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/LBss2.m) | `a2b8c0a3b88123e61e401060c12e8fef25f0fb7b` |
| [LBss3.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/LBss3.m) | `618be057654d5d2b984e94bd7b9e27eb8a04cbae` |
| [LBssR.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/LBssR.m) | `95c5582875d58a456a30e2976f506cb972cfda5b` |
| [PSO_ALBP01.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/PSO_ALBP01.m) | `59dce74d9d56540c9a144046ded7ad1cec99d8ee` |
| [PSO_line_balance.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/PSO_line_balance.m) | `54f65a01b9abb89e70c3d250f4a96306c4e4b67e` |
| [Rmetric.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/Rmetric.m) | `4d7b7b9651ad6caf71a500cb9de85ababdf95b6b` |
| [block_pso.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/block_pso.m) | `59681af28ce971bfd31a668bbae55b18f75f95c5` |
| [calculateCrowdingDistance.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/calculateCrowdingDistance.m) | `2afb854ec6b4a4a463a5b44e4c3e0b00226cf8a5` |
| [cown.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/cown.m) | `7ae37fca1f3d26429da1e0ee556e6a6c3bf77d69` |
| [direction.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/direction.m) | `30fcf46670f225d3889c92717fbbff5715f2dce1` |
| [fitness.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/fitness.m) | `bb324bfda2468dc0f5311aa595dc1488d137d76e` |
| [fitness1.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/fitness1.m) | `05c0a3a0d9e69be8de59a8b8d8cfe2a97fc3bd61` |
| [fitness2.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/fitness2.m) | `8b01a4190262982e10ffbcf02f8fa5d84dbd3ac8` |
| [hypervolume.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/hypervolume.m) | `0b77e5dbd63f7a5b3e7f1d9ef1b87c75ec726ff9` |
| [hypervolumethree.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/hypervolumethree.m) | `15a5decf344623a24ed61ac7f90e4a5f24cdd114` |
| [hypervolumetwo.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/hypervolumetwo.m) | `212f957b2877c8fccb915312ac18ba997f9fb418` |
| [p.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/p.m) | `9cbe4ff721cc0cb24943442796cfe9027fbc51b8` |
| [parajim.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/parajim.m) | `ac0100954c166548aff779c367d6f8a1687833ff` |
| [ppx.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/ppx.m) | `b073fdd762c2174867d278bfeb5a59e6d41caad9` |
| [pso_anser.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/pso_anser.m) | `279c879661fb0812f0cdaef3e7f636478330814d` |
| [pso_block_samedifference.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/pso_block_samedifference.m) | `5273deedddbcabef681094679c2a2afe10d90d61` |
| [pso_samedifference.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/pso_samedifference.m) | `ef8fdbc1e155adfd929609ebf7e892b8144c1533` |
| [tax1.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/tax1.m) | `39b4c02c0eaeef4ac11d02d066a1501a996cf659` |
| [tax2.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/tax2.m) | `7318a9fa331838305ebcd06be1eff239e0c3a23e` |
| [taxlbss.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/taxlbss.m) | `d971fd132ecfdc9cb0c88e68030e0303f3227815` |
| [taxpsonoc.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/BGA%E6%8B%86%E7%B5%84pso%E6%9F%8F%E6%8B%89%E5%9C%96%E7%89%88%E6%9C%AC/taxpsonoc.m) | `0d385a62002d44f45f470e858fa260f934578223` |

### smith

[開啟原始完整資料夾](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/tree/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith)

| 原始函式或腳本 | Git blob |
|---|---|
| [GRATH.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/GRATH.m) | `7060e6e1b5b81d348334df51db24e5185f5d3898` |
| [LBa.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/LBa.m) | `6986f8be22b792eb4f9e9629fbbbe2be5497d1d4` |
| [LBa01.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/LBa01.m) | `8089b9c1b836106f228dcb521bd06921c3635b45` |
| [LBa2.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/LBa2.m) | `7f344809fd97f4c00417e73bb9fe5ae795456d61` |
| [LBb.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/LBb.m) | `9c59b81b99b7b856cc9f295e75dc7be68cad0ab2` |
| [LBb01.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/LBb01.m) | `be235dfb4a99c7639f6a6ec8f28d41d1051647d7` |
| [LBb2.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/LBb2.m) | `6692b9b548f699f6bfdf33b4a13b5910689b4865` |
| [LBb3.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/LBb3.m) | `8b82df4416b9c980ef12e222f379661bb54f6396` |
| [LBbn.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/LBbn.m) | `d73d36516b7be3ae66b09deffb8f7993c5840837` |
| [LBcc.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/LBcc.m) | `4d585fb414f6d031e9c047d44df8f960f9bf2ff4` |
| [LBrr1.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/LBrr1.m) | `91aea8057d1cfc4c56418f04522c33cd9fdc49e8` |
| [LBss1.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/LBss1.m) | `844d39527471b6e6d3321bea74c5f14ff300000b` |
| [LBss2.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/LBss2.m) | `e49720048f9b1025892e8c20bac774ac375d9b52` |
| [LBss3.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/LBss3.m) | `8986d8e24cc2aa3d6f3627857e52ffa8d028a17c` |
| [LBss4.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/LBss4.m) | `51393334db8fa79e62dc5103740cf3067037b476` |
| [LBssR.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/LBssR.m) | `5c4b51f86753bd227c0852c591898321da27bb6a` |
| [LBssR2.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/LBssR2.m) | `7c5f18d4e3f8e0a4676d70619d6837bb24728fc2` |
| [Rmetric.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/Rmetric.m) | `30a0840a5575c827d068e3d98965e93c045413f9` |
| [SmithGAs.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/SmithGAs.m) | `c7cd5123e27d91ec9c10cebf8ef61fe0fe2f191e` |
| [compare.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/compare.m) | `301e3bb24e6ec9043f2adec7c383e272b21848a3` |
| [direction.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/direction.m) | `d8b5d05b370779c105a7f3de0974690eadd11109` |
| [hypervolume.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/hypervolume.m) | `2089b3d63e95f281e6d2387cccb014c949a16145` |
| [hypervolume2.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/hypervolume2.m) | `cc1afbe1c95fe46573df557558ac0e2c0180311d` |
| [p.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/p.m) | `2ede5893d12d870b411f74e4f18eaee810520ecb` |
| [parajim.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/parajim.m) | `ac0100954c166548aff779c367d6f8a1687833ff` |
| [parajim2.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/parajim2.m) | `0f2fa44531f1b6960d5d793f136e5f375f0fbb4d` |
| [ppx.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/ppx.m) | `370d996203eb5edab8ec0cdf5563c89596796685` |
| [ppx2.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/ppx2.m) | `187f91afbd5b87e3191543d6e3f51e6ff902feee` |
| [soptax.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/soptax.m) | `ef5ebdc40ebecfbd5112b15336f93152dcf6f338` |
| [untitled.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/untitled.m) | `fe0e4ce71a7048e23e1319b6dad2ee4919f72f36` |
| [untitled2.m](https://github.com/qwsazx852/Manufacturing-algorithm-portfolio/blob/817852a5ef62368e19c47efd99b89d7a8e1fc5e8/matlab_legacy/smith/untitled2.m) | `0680e8a20d16396714ad3cf0865caaea141ff55a` |

[正式碩論與數學模型](masters-thesis.md) · [回 MATLAB 目錄](README.md)
