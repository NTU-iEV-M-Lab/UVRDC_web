/**
 * The three vehicle platforms shown on 關於中心 (#vehicle-platforms, inside #facilities).
 * zh-Hant strings; translate with t(). Descriptions are one sentence.
 * `type` states what the image is (model illustration vs. vehicle photo).
 */
export const vehiclePlatforms=[
 {id:'amr',image:'assets/platform-amr-concept.webp',type:'模型示意',title:'自主移動機器人（AMR）',description:'地面載具的任務需要連結環境感知、定位建圖與路徑規劃，再由運動控制完成移動。'},
 {id:'bus',image:'assets/platform-autonomous-bus.webp',type:'實車照片',title:'自駕巴士',description:'自駕巴士將感測器、定位資訊、路徑規劃與車輛控制整合到實車。'},
 {id:'uav',image:'assets/platform-uav-concept.webp',type:'機型示意',title:'無人機',description:'空中載具需要同時考量姿態、位置與任務航線。'},
] as const;
