# 一捲修圖

把手機或相機的照片放進來，套底片和 CCD 色彩、調光線、修人像，再用原本的大小存出來。照片只在使用者的裝置上處理，不會上傳。

- 可以開：JPG、PNG、WebP、HEIC、相機 RAW（NEF、ARW、CR2、CR3、DNG、RAF、RW2、ORF 等）
- 可以存：JPG（保留完整顏色解析度）、PNG 無損
- 不縮圖。大照片分塊處理，不受瀏覽器畫布大小限制
- RAW 以 16 位元處理；解不開時改用機身產生的 JPG
- 保留拍攝資訊；地點預設拿掉
- 廣色域照片（Display P3）會保留色域
- 每張照片各記各的調整，可以一次套到全部、整批匯出
- 遮色片：主體、天空、背景、人物部位、筆刷、漸層、圓形、顏色範圍、明暗範圍，可以加、減、重疊
- 一鍵風格：自動選天空、主體、人像、背景模糊，加上整張的人像和旅行風格
- 32 款風格、曲線、單色調整、分離色調、人像、修補、降噪、裁切、透視校正、邊框
- 自動調整、白平衡滴管、前後對比、過曝提示
- 照片和調整暫存在使用者的瀏覽器裡，下次打開可以接著修
- 匯入 Nikon 設定檔（.NCP、.NP3）

## 放上網

把所有檔案上傳到 repo 最外層，再用 GitHub Pages 或 Render 的 Static Site 發佈。`vision.js` 是辨識引擎，`subject.js`、`sky.js`、`parts.js` 是認主體、天空、頭髮和衣服用的模型，要跟 `index.html` 放在一起。之後更新通常只要換 `index.html`。

## 授權

- 底片色彩表（`index.html` 裡的 `ASSETS.lut`）改作自 RawTherapee Film Simulation Collection，作者 Pat David、Pavlov Dmitry、Michael Ezra，以 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 釋出，改作後的色彩表也用同一授權。
- RAW 解碼：[LibRaw](https://www.libraw.org/)（LGPL 2.1 / CDDL 1.0），經由 [libraw-wasm](https://github.com/ybouane/LibRaw-Wasm)，執行時從 jsDelivr 載入。
- HEIC 解碼：[libheif](https://github.com/strukturag/libheif)（LGPL 3.0），經由 libheif-js，執行時從 jsDelivr 載入。
- 人像辨識：[Human](https://github.com/vladmandic/human)（MIT），模型來自 MediaPipe（Apache-2.0），執行時從 jsDelivr 載入。
- 選取主體：[U²-Net](https://github.com/xuebinqin/U-2-Net) 小型版（Apache-2.0）。
- 選取天空：[Sky-Segmentation-and-Post-processing](https://github.com/xiongzhu666/Sky-Segmentation-and-Post-processing)（MIT，Copyright (c) 2021 xiongzhu666）。
- 辨識引擎：[TensorFlow.js](https://github.com/tensorflow/tfjs)（Apache-2.0），臉部特徵點為 MediaPipe Face Mesh（Apache-2.0）。
- 分辨頭髮、衣服、皮膚：[MediaPipe Selfie Multiclass](https://ai.google.dev/edge/mediapipe/solutions/vision/image_segmenter)（Google，Apache-2.0，權重壓成 8 位元）。
- Nikon 設定檔格式參考 [Nikon-Picture-Control-NCP-Analysis](https://github.com/Pinksert/Nikon-Picture-Control-NCP-Analysis) 和 [nikon-flexible-color-picture-control](https://github.com/ssssota/nikon-flexible-color-picture-control)（MIT）。
- 範例照片：取自 [Start Bootstrap Business Casual](https://github.com/StartBootstrap/startbootstrap-business-casual)（MIT）。

風格名稱只用來說明參考方向，與 Fujifilm、Nikon、Canon、Ricoh、OM SYSTEM 等品牌無關。
