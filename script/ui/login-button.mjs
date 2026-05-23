const Assets = {
    'login': `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="M480-120v-80h280v-560H480v-80h280q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H480Zm-80-160-55-58 102-102H120v-80h327L345-622l55-58 200 200-200 200Z"/></svg>登录`,
    'logout': `<svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="currentColor"><path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h280v80H200v560h280v80H200Zm440-160-55-58 102-102H360v-80h327L585-622l55-58 200 200-200 200Z"/></svg>退出`,
}

export class __LoginButton {
    button;
    state = false; // out
    events = [];
    constructor(button) {
        this.button = button;
    }
    addListener(event) {
        this.events.push(event);
    }
    removeListener(event) {
        this.events = this.events.filter(v => v != event);
    }
    switchButtonContent() {
        this.button.innerHTML = Assets[this.state ? 'logout' : 'login'];
    }
    async changeState(force_state) {
        this.state = force_state !== undefined ? !!force_state : !this.state;
        this.switchButtonContent();
        return this.emit();
    }
    async emit() {
        return Promise.all(this.events.map(
            event => event(this.state, this.button)
        ));
    }
}

const LoginButton = new __LoginButton();

export default LoginButton;