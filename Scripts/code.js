//@ts-check

// create a set of templates for different blocks of the web

/** @type {Map<string , string>} */
const templates = new Map([
    ["tro_para_block", 
        `
        <div class="tro_para" {{attr}}>
            <p>{{slot1}}</p>
        </div>
        `],
    ["Static_img_lap_para_block", 
        `
        <div class="S_imgLapPara" {{attr}}>
            {{slot1}}
            <p>{{slot2}}</p>
        </div>
        `
    ],
    ["Dynamic_img_lap_para_block",
        `
        <div class="D_imgLapPara" {{attr}}>
            {{slot1}} 
        </div>
        `
    ],
    [
        "Image_sided_text",
        `
        <div class="image_s_txt" {{attr}}>
            {{slot1}}
            <p>{{slot2}}</p>
        <div>
        `
    ]
])
