/**
 * The three vehicle platforms shown on 設備與平台 (#vehicle-platforms) and as
 * thumbnails on 中心簡介 (#facilities). zh-Hant strings; translate with t().
 * `type` states what the image is (model illustration vs. vehicle photo).
 */
export const vehiclePlatforms=[
 {id:'amr',image:'assets/platform-amr-concept.webp',type:'模型示意',title:'自主移動機器人（AMR）',description:'地面載具的任務需要連結環境感知、定位建圖與路徑規劃，再由運動控制完成移動。以 AMR 的系統構成為例，可討論感測資料、導航流程與底盤介面如何整合。'},
 {id:'bus',image:'assets/platform-autonomous-bus.webp',type:'實車照片',title:'自駕巴士',description:'自駕巴士將感測器、定位資訊、路徑規劃與車輛控制整合到實車。從感測器配置到車輛介面，可進一步討論訊號如何傳遞，以及模擬情境與實車測試如何相互對照。'},
 {id:'uav',image:'assets/platform-uav-concept.webp',type:'機型示意',title:'無人機',description:'空中載具需要同時考量姿態、位置與任務航線。研究基礎涵蓋飛行控制、感測通訊及風擾下的運動反應，透過模擬與實驗情境，討論控制方法與系統整合。'},
] as const;
