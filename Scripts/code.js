
// @ts-check

/**
 * Template registry
 * @type {Map<string, string>}
 */
const templates = new Map([
    [
        "content_para_block",
        `
        <div class="content_para" {{{attr}}}>
            <p>{{slot1}}</p>
        </div>
        `
    ],

    [
        "Static_img_lap_para_block",
        `
        <div class="S_imgLapPara" {{{attr}}}>
            {{{slot1}}}
            <p>{{slot2}}</p>
        </div>
        `
    ],

    [
        "Dynamic_img_lap_para_block",
        `
        <div class="D_imgLapPara" {{{attr}}}>
            <div class="carrier">
                {{{slot1}}}
            </div>
        </div>
        `
    ],

    [
        "Image_sided_text",
        `
        <div class="image_s_txt" {{{attr}}}>
            {{{slot1}}}
            <p>{{slot2}}</p>
        </div>
        `
    ]
]);


/**
 * @param {string|number} value
 * @returns {string}
 */
function escapeHTML(value) {

    /** @type {Record<string, string>} */
    const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    };

    return String(value).replace(/[&<>"']/g, char => entities[char]);
}


/**
 * Replace placeholders in a template.
 *
 * {{key}}   = Escaped text
 * {{{key}}} = Raw HTML (trusted content only)
 *
 * @param {string} template
 * @param {Record<string, string|number>} values
 * @returns {string}
 */
function renderTemplate(template, values) {

    return template.replace(
        /{{{(\w+)}}}|{{(\w+)}}/g,
        (match, rawKey, escapedKey) => {

            const key = rawKey || escapedKey;

            if (!(key in values)) {
                throw new Error(`Missing template value: ${key}`);
            }

            const value = values[key];

            // Triple braces allow intentional HTML.
            if (rawKey) {
                return String(value);
            }

            // Double braces escape HTML.
            return escapeHTML(value);
        }
    );
}


/**
 * Main templating engine.
 *
 * @param {string} data JSON configuration
 * @returns {string} Generated HTML
 */
function Templator(data) {

    const parsed = JSON.parse(data);

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        throw new Error("Invalid template configuration.");
    }

    let result = "";

    for (const [id, config] of Object.entries(parsed)) {

        if (!config || typeof config !== "object" || Array.isArray(config)) {
            throw new Error(`Invalid configuration at block: ${id}`);
        }

        const templateNames = Object.keys(config);

        if (templateNames.length !== 1) {
            throw new Error(`Block ${id} must contain exactly one template.`);
        }

        const templateName = templateNames[0];

        // Find template
        const template = templates.get(templateName);

        if (!template) {
            throw new Error(`Template not found: ${templateName}`);
        }

        // Get template values
        const values = config[templateName];

        if (!values || typeof values !== "object" || Array.isArray(values)) {
            throw new Error(`Invalid values in block: ${id}`);
        }

        // Render and append
        result += renderTemplate(template, values);
    }

    return result;
}
