export class __Sidebar {
    sidebars;
    togglers;
    onToggle;
    initialized = false;
    #current_bind = [];

    constructor({ sidebars = null, togglers = null, onToggle = null } = {}) {
        this.updateConfig({ sidebars, togglers, onToggle });
    }

    updateConfig({ sidebars = null, togglers = null, onToggle = null } = {}) {
        let result = {
            sidebarUpdated: true,
            togglersUpdated: true,
            unwrap: function () {
                if (!(this.sidebarUpdated && this.togglersUpdated)) {
                    console.error(this);
                    alert('Error!');
                }
            }
        };
        this.clearBindings();
        if ((!Array.isArray(sidebars)) || sidebars.some(element => !(element instanceof HTMLElement))) result.sidebarUpdated = false;
        else this.sidebars = sidebars;
        if ((!Array.isArray(togglers)) || togglers.some(element => !(element instanceof HTMLElement))) result.togglersUpdated = false;
        else this.togglers = togglers;
        this.onToggle = onToggle;
        this.updateBindings();
        return result;
    }

    clearBindings() {
        this.togglers?.forEach((toggler) => {
            toggler.removeEventListener('click', this.#current_bind);
        })
    }

    updateBindings() {
        this.#current_bind = (event) => {
            let current_status = event.currentTarget.getAttribute('data-sidebar-toggle') ?? 'close';
            current_status = current_status == 'close' ? 'open' : 'close';
            [...this.sidebars, ...this.togglers].forEach((element) => {
                element.setAttribute('data-sidebar-toggle', current_status);
            });
            if (typeof this.onToggle === 'function') {
                this.onToggle(current_status);
            }
        }
        this.togglers?.forEach((toggler) => {
            toggler.addEventListener('click', this.#current_bind);
        });
    }

    forceCurrent(type) {
        type = type == 'close' ? 'open' : 'close';
        let trigger_obj = {
            currentTarget: {
                getAttribute: () => {
                    return type;
                }
            }
        }
        this.#current_bind(trigger_obj);
    }
}

const Sidebar = new __Sidebar();

export default Sidebar;