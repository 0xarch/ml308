export function cardHtml(id, param) {
    return `
<div class='card' id="${id}" ${param.accent && `style='--accent: ${param.accent}'`}>
<h2>${param.header ?? ''}</h2>
<p>${param.description ?? ''}</p>
<a class='hcw-button' ${param.url ? `href="${param.url}"` : `disabled`}>${param.enter_text ?? ''}</a>
</div>
`}

export function sidelineHtml(id, param) {
    return `
<div class='side-line' id="${id ?? ''}" ${param.accent && `style='--accent: ${param.accent}'`}>
<span>
<h2>${param.header ?? ''}</h2>
<p>${param.description ?? ''}</p>
</span>
<a class='hcw-button' ${param.url ? `href="${param.url}"` : `disabled`}>${param.enter_text ?? ''}</a>
</div>
`}