import LoginButton from "../../script/ui/login-button.mjs";
import Sidebar from "../../script/ui/sidebar.mjs"
import { funcs } from '../../funcs/main.mjs';
import { cardHtml, sidelineHtml } from "../../script/ui/card.mjs";
import { setup } from "../../script/ui/shared.mjs";

document.addEventListener('DOMContentLoaded', () => {
    setup();
    let sidebar = document.querySelector('#global-aside');
    let header = document.querySelector('#global-header');
    let main = document.querySelector('#global-main');
    let mobileEvent = () => {
        if (matchMedia('(max-width: 800px)').matches) {
            Sidebar.forceCurrent('close');
        }
    }
    Sidebar.updateConfig({
        sidebars: [
            sidebar,
            document.body
        ],
        togglers: [
            document.querySelector('#global-header_aside-button'),
            document.querySelector('#global-aside_aside-button'),
        ],
        onToggle: (state) => {
            if (state == 'open') {
                setTimeout(() => {
                    header.addEventListener('click', mobileEvent);
                    main.addEventListener('click', mobileEvent);
                }, 0);
            } else {
                header.removeEventListener('click', mobileEvent);
                main.removeEventListener('click', mobileEvent);
            }
        }
    }).unwrap();

    let login_button = document.querySelector('#login-button');
    LoginButton.button = login_button;
    LoginButton.changeState(false); // not login now

    let line_container = document.querySelector('#line-container');
    let total_card = '', total_line = '';
    Object.entries(funcs).forEach(([id, value]) => {
        total_line += sidelineHtml(`line-container_line-${id}`, value);
    })
    line_container.innerHTML = total_line;

    window.dispatchEvent(new CustomEvent('ContentReady', {
        detail: {
            timestamp: Date.now(),
            message: 'DOM content is ready'
        }
    }));
})