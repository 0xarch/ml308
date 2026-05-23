let _DOMParser = new DOMParser();

export const createHomeButton = ({ link = '/', id, text = '主页' } = {}) => {
    const str = `
<a href='${link}' id="${id}" class="hcw-button">
    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px"
        fill="currentColor">
        <path
            d="M240-200h120v-240h240v240h120v-360L480-740 240-560v360Zm-80 80v-480l320-240 320 240v480H520v-240h-80v240H160Zm320-350Z" />
    </svg>
    ${text}
</a>
`;
    const child = _DOMParser.parseFromString(str.trim(), 'text/html').body.childNodes[0];
    return child;
}

export const createSidebarButton = ({ id } = {}) => {
    const str = `
<button id="${id}" class="hcw-button">
    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px"
        fill="currentColor">
        <path
            d="M120-240v-80h520v80H120Zm664-40L584-480l200-200 56 56-144 144 144 144-56 56ZM120-440v-80h400v80H120Zm0-200v-80h520v80H120Z" />
    </svg>
</button>
`;
    const child = _DOMParser.parseFromString(str.trim(), 'text/html').body.childNodes[0];
    return child;
}

export function setup() {
    const global_header = document.querySelector('#global-header');
    const header_right_container = global_header.querySelector('&>.header-content-right');
    const global_sidebar = document.querySelector('#global-aside');
    const sidebar_header = global_sidebar.querySelector('&>.aside-header');
    let homeButton = createHomeButton({ link: '/', id: 'global-header_homepage' });
    header_right_container.insertBefore(homeButton, header_right_container.firstChild);

    let headerSidebarButton = createSidebarButton({ id: 'global-header_aside-button' });
    global_header.insertBefore(headerSidebarButton, global_header.firstChild);

    let sidebarSidebarButton = createSidebarButton({ id: 'global-aside_aside-button' });
    sidebar_header.insertBefore(sidebarSidebarButton, sidebar_header.firstChild);
}