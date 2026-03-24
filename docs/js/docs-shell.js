/* docs/js/docs-shell.js - The "Dumb & Boring" Layout Shell */

class HtcPage extends HTMLElement {
    constructor() {
        super();
        this.sidebarLinks = [
            {
                        "group": "Layouts",
                        "links": [
                                    {
                                                "name": "Layout & Fluidity",
                                                "id": "layout-intro",
                                                 "href": "docs/layouts/intro/index.html",
                                                "is_layout": true
                                    },
                                    {
                                                "name": "Container",
                                                "id": "layout-container",
                                                 "href": "docs/layouts/container/index.html",
                                                "is_layout": true
                                    },
                                    {
                                                "name": "Grid System",
                                                "id": "layout-grid-system",
                                                 "href": "docs/layouts/grid-system/index.html",
                                                "is_layout": true
                                    },
                                    {
                                                "name": "Flexbox",
                                                "id": "layout-flexbox",
                                                 "href": "docs/layouts/flexbox/index.html",
                                                "is_layout": true
                                    },
                                    {
                                                "name": "Stacks",
                                                "id": "layout-stacks",
                                                 "href": "docs/layouts/stacks/index.html",
                                                "is_layout": true
                                    },
                                    {
                                                "name": "Responsive Visiblity",
                                                "id": "layout-responsive-visiblity",
                                                 "href": "docs/layouts/responsive-visiblity/index.html",
                                                "is_layout": true
                                    }
                        ]
            },
            {
                        "group": "Components",
                        "links": [
                                    {
                                                "name": "Accordion",
                                                "id": "accordion",
                                                 "href": "docs/components/accordion/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Alert",
                                                "id": "alert",
                                                 "href": "docs/components/alert/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Alert Dialog",
                                                "id": "alert-dialog",
                                                 "href": "docs/components/alert-dialog/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Aspect Ratio",
                                                "id": "aspect-ratio",
                                                 "href": "docs/components/aspect-ratio/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Avatar",
                                                "id": "avatar",
                                                 "href": "docs/components/avatar/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Badge",
                                                "id": "badge",
                                                 "href": "docs/components/badge/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Breadcrumb",
                                                "id": "breadcrumb",
                                                 "href": "docs/components/breadcrumb/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Button",
                                                "id": "button",
                                                 "href": "docs/components/button/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Button Group",
                                                "id": "button-group",
                                                 "href": "docs/components/button-group/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Calendar",
                                                "id": "calendar",
                                                 "href": "docs/components/calendar/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Card",
                                                "id": "card",
                                                 "href": "docs/components/card/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Carousel",
                                                "id": "carousel",
                                                 "href": "docs/components/carousel/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Chart",
                                                "id": "chart",
                                                 "href": "docs/components/chart/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Checkbox",
                                                "id": "checkbox",
                                                 "href": "docs/components/checkbox/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Collapsible",
                                                "id": "collapsible",
                                                 "href": "docs/components/collapsible/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Combobox",
                                                "id": "combobox",
                                                 "href": "docs/components/combobox/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Command",
                                                "id": "command",
                                                 "href": "docs/components/command/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Context Menu",
                                                "id": "context-menu",
                                                 "href": "docs/components/context-menu/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Data Table",
                                                "id": "data-table",
                                                 "href": "docs/components/data-table/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Date Picker",
                                                "id": "date-picker",
                                                 "href": "docs/components/date-picker/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Dialog",
                                                "id": "dialog",
                                                 "href": "docs/components/dialog/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Direction",
                                                "id": "direction",
                                                 "href": "docs/components/direction/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Drawer",
                                                "id": "drawer",
                                                 "href": "docs/components/drawer/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Dropdown Menu",
                                                "id": "dropdown-menu",
                                                  "href": "docs/components/dropdown-menu/index.html",
                                                 "is_layout": false
                                     },
                                     {
                                                 "name": "Footer",
                                                 "id": "footer",
                                                  "href": "docs/components/footer/index.html",
                                                 "is_layout": false
                                     },
                                     {
                                                 "name": "Header",
                                                 "id": "header",
                                                  "href": "docs/components/header/index.html",
                                                 "is_layout": false
                                     },
                                     {
                                                "name": "Empty",
                                                "id": "empty",
                                                 "href": "docs/components/empty/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Field",
                                                "id": "field",
                                                 "href": "docs/components/field/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Hover Card",
                                                "id": "hover-card",
                                                 "href": "docs/components/hover-card/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Input",
                                                "id": "input",
                                                 "href": "docs/components/input/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Input Group",
                                                "id": "input-group",
                                                 "href": "docs/components/input-group/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Input OTP",
                                                "id": "input-otp",
                                                 "href": "docs/components/input-otp/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Item",
                                                "id": "item",
                                                 "href": "docs/components/item/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Kbd",
                                                "id": "kbd",
                                                 "href": "docs/components/kbd/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Label",
                                                "id": "label",
                                                 "href": "docs/components/label/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Menubar",
                                                "id": "menubar",
                                                 "href": "docs/components/menubar/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Native Select",
                                                "id": "native-select",
                                                 "href": "docs/components/native-select/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Navigation Menu",
                                                "id": "navigation-menu",
                                                 "href": "docs/components/navigation-menu/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Pagination",
                                                "id": "pagination",
                                                 "href": "docs/components/pagination/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Popover",
                                                "id": "popover",
                                                 "href": "docs/components/popover/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Progress",
                                                "id": "progress",
                                                 "href": "docs/components/progress/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Radio Group",
                                                "id": "radio-group",
                                                 "href": "docs/components/radio-group/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Resizable",
                                                "id": "resizable",
                                                 "href": "docs/components/resizable/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Scroll Area",
                                                "id": "scroll-area",
                                                 "href": "docs/components/scroll-area/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Select",
                                                "id": "select",
                                                 "href": "docs/components/select/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Separator",
                                                "id": "separator",
                                                 "href": "docs/components/separator/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Sheet",
                                                "id": "sheet",
                                                 "href": "docs/components/sheet/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Sidebar",
                                                "id": "sidebar",
                                                 "href": "docs/components/sidebar/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Skeleton",
                                                "id": "skeleton",
                                                 "href": "docs/components/skeleton/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Slider",
                                                "id": "slider",
                                                 "href": "docs/components/slider/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Sonner",
                                                "id": "sonner",
                                                 "href": "docs/components/sonner/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Spinner",
                                                "id": "spinner",
                                                 "href": "docs/components/spinner/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Switch",
                                                "id": "switch",
                                                 "href": "docs/components/switch/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Tabs",
                                                "id": "tabs",
                                                 "href": "docs/components/tabs/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Textarea",
                                                "id": "textarea",
                                                 "href": "docs/components/textarea/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Toast",
                                                "id": "toast",
                                                 "href": "docs/components/toast/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Toggle",
                                                "id": "toggle",
                                                 "href": "docs/components/toggle/index.html",
                                                "is_layout": false
                                    },
                                    {
                                                "name": "Toggle Group",
                                                "id": "toggle-group",
                                                 "href": "docs/components/toggle-group/index.html",
                                                "is_layout": false
                                    },
                                     {
                                                 "name": "Theme Switcher",
                                                 "id": "theme-switcher",
                                                  "href": "docs/components/theme-switcher/index.html",
                                                 "is_layout": false
                                     },
                                     {
                                                 "name": "Tooltip",
                                                 "id": "tooltip",
                                                  "href": "docs/components/tooltip/index.html",
                                                 "is_layout": false
                                     },
                                    {
                                                "name": "Typography",
                                                "id": "typography",
                                                 "href": "docs/components/typography/index.html",
                                                "is_layout": false
                                    }
                        ]
            },
            {
                "group": "Patterns",
                "links": [
                    {
                        "name": "Dashboard",
                        "id": "pattern-dashboard",
                         "href": "docs/patterns/dashboard/index.html",
                        "is_layout": false
                    },
                    {
                        "name": "Settings",
                        "id": "pattern-settings",
                         "href": "docs/patterns/settings/index.html",
                        "is_layout": false
                    },
                    {
                        "name": "Pricing",
                        "id": "pattern-pricing",
                         "href": "docs/patterns/pricing/index.html",
                        "is_layout": false
                    },
                    {
                        "name": "User Management",
                        "id": "user-management-pattern",
                         "href": "docs/patterns/user-management/index.html",
                        "is_layout": false
                    },
                    {
                        "name": "Authentication",
                        "id": "pattern-auth",
                        "href": "docs/patterns/auth/index.html",
                        "is_layout": false
                    }
                ]
            }
        ];
    }

    connectedCallback() {
        // Calculate relative path to root (docs is usually 2 or 3 levels deep)
        const depth = window.location.pathname.split('/').filter(p => p !== '').length;
        // If on GitHub Pages subpath '/htcomp/', we need to be careful.
        // Actually, just calculating the relative path from the current file to project root:
        // We are in /docs/group/page/index.html (3 levels from root)
        // OR /docs/group/index.html (2 levels from root)
        
        let relPath = '';
        const path = window.location.pathname;
        if (path.includes('/docs/')) {
            const parts = path.substring(path.indexOf('/docs/')).split('/').filter(p => p !== '');
            // components/button/index.html -> 3 parts -> ../../
            // layouts/intro/index.html -> 3 parts -> ../../
            relPath = '../'.repeat(parts.length - 1);
        }
        this.relRoot = relPath;

        // Use setTimeout to ensure child elements are parsed
        setTimeout(() => {
            if (this.dataset.rendered) return;
            this.render();
        }, 0);
    }

    render() {
        const title = this.getAttribute('title') || 'Component';
        const activeId = this.getAttribute('active') || '';
        const content = this.innerHTML;
        
        // Mark as rendered
        this.dataset.rendered = "true";
        this.innerHTML = '';
        this.className = 'htc-shell-root';

        // Inject HTML Structure
        this.insertAdjacentHTML('afterbegin', `
            <header class="mobile-header" id="htc-mobile-header">
                <span class="htc-brand">HTComp</span>
                <button class="htc-btn htc-btn-ghost htc-btn-sm" onclick="document.getElementById('htc-sidebar').classList.toggle('is-open')">Menu</button>
            </header>

            <div class="htc-main-layout">
                <aside id="htc-sidebar" class="htc-docs-sidebar">
                    <div class="sidebar-header htc-hide-mobile">
                        <div class="htc-logo-box"></div>
                        HTComp
                    </div>
                    <nav class="sidebar-nav">
                        ${this.renderSidebar()}
                    </nav>
                </aside>
                <main class="htc-docs-main">
                    <div class="htc-container-fluid">
                        <div class="htc-docs-header">
                            <h1 class="htc-h1">${title}</h1>
                        </div>
                        <hr class="htc-separator" style="margin-bottom: 2rem;">
                        
                        <div class="htc-content-area">
                            ${content}
                        </div>
                    </div>
                </main>
            </div>
        `);

        // Highlight Active
        if (activeId) {
            const activeLink = this.querySelector(`[data-sidebar-id="${activeId}"]`);
            if (activeLink) activeLink.classList.add('is-active');
        }

        // Apply page title
        document.title = `${title} | HTComp Documentation`;
    }

    renderSidebar() {
        return this.sidebarLinks.map(group => `
            <div class="sidebar-group">
                <h4 class="sidebar-group-title">${group.group}</h4>
                ${group.links.map(link => `
                    <a href="${this.relRoot}${link.href}" data-sidebar-id="${link.id}" class="sidebar-link">${link.name}</a>
                `).join('')}
            </div>
        `).join('');
    }


    escapeHTML(str) {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }
}

// Minimal Shell Styles (Inlined for "Dumb & Boring" portability)
const shellStyles = `
    .htc-shell-root { display: block; min-height: 100vh; background: var(--bg-body); }
    .htc-main-layout { display: flex; width: 100%; min-height: 100vh; }
    .htc-docs-sidebar { 
        width: 280px; height: 100vh; position: sticky; top: 0; 
        border-right: 1px solid var(--border-base); background: #f9f8f3; 
        overflow-y: auto; z-index: 100;
    }
    .mobile-header { 
        display: none; height: 60px; background: var(--bg-surface); 
        border-bottom: 1px solid var(--border-base); padding: 0 1rem; 
        align-items: center; justify-content: space-between; position: sticky; top: 0; z-index: 200;
    }
    .htc-docs-main { flex: 1; padding: 4rem 6rem; min-width: 0; background: white; }
    .sidebar-header { padding: 1.5rem; font-weight: 600; border-bottom: 1px solid var(--border-base); display: flex; align-items: center; gap: 10px; }
    .htc-logo-box { width: 24px; height: 24px; background: var(--color-primary-500); border-radius: 6px; }
    .sidebar-group { padding: 1.5rem 0 0.5rem; }
    .sidebar-group-title { margin: 0 1.5rem 0.5rem; font-size: 0.75rem; font-weight: 700; color: #8c8872; text-transform: uppercase; letter-spacing: 0.05em; }
    .sidebar-link { padding: 0.4rem 1.5rem; font-size: 0.9rem; color: #4a4737; text-decoration: none; display: block; transition: all 0.2s; border-left: 3px solid transparent; }
    .sidebar-link:hover { color: var(--text-base); background: rgba(0,0,0,0.03); }
    .sidebar-link.is-active { color: #a18a4d; font-weight: 600; border-color: #a18a4d; background: #f2f0e6; }
    .htc-brand { font-weight: 600; }

    /* Tabs & Code View */
    /* Snippet Level Demos */
    .htc-demo-container { margin-bottom: 3rem; }
    .htc-demo-title { font-size: 1.25rem; font-weight: 600; margin-bottom: 0.75rem; color: var(--text-base); }
    .htc-demo-description { font-size: 0.95rem; color: var(--text-muted); margin-bottom: 1.25rem; }
    
    .htc-demo-preview { 
        padding: 2rem; border: 1px solid var(--border-base); 
        border-radius: var(--radius-lg) var(--radius-lg) 0 0;
        background: white; position: relative;
    }
    
    .htc-demo-toolbar { 
        display: flex; align-items: center; justify-content: space-between;
        padding: 0.5rem 1rem; background: var(--bg-muted);
        border: 1px solid var(--border-base); border-top: none;
    }
    .htc-demo-lang { font-size: 0.75rem; font-weight: 600; color: var(--text-muted); text-transform: uppercase; }
    .htc-demo-copy { 
        font-size: 0.75rem; font-weight: 500; color: var(--text-muted);
        background: transparent; border: 1px solid var(--border-base);
        padding: 0.2rem 0.6rem; border-radius: var(--radius-sm); cursor: pointer; transition: all 0.2s;
    }
    .htc-demo-copy:hover { color: var(--text-base); background: var(--bg-surface); }
    .htc-demo-copy.is-copied { color: white; background: var(--color-success-600); border-color: var(--color-success-500); }
    
    .htc-demo-code { 
        border: 1px solid var(--border-base); border-top: none;
        border-radius: 0 0 var(--radius-lg) var(--radius-lg);
        background: #1e1e1e; padding: 1.25rem; overflow-y: hidden;
    }
    .htc-demo-code pre { margin: 0; overflow-x: auto; }
    .htc-demo-code code { font-family: 'JetBrains Mono', monospace; font-size: 0.85rem; color: #d4d4d4; }

    @media (max-width: 767px) {
        .mobile-header { display: flex; }
        .htc-docs-sidebar { 
            position: fixed !important; top: 60px; left: 0; height: calc(100vh - 60px); 
            transform: translateX(-100%); transition: transform 0.3s ease; 
        }
        .htc-docs-sidebar.is-open { transform: translateX(0); }
        .htc-docs-main { padding: 1.5rem; }
    }
`;

const styleTag = document.createElement('style');
styleTag.innerHTML = shellStyles;
document.head.appendChild(styleTag);

customElements.define('htc-page', HtcPage);

/**
 * HtcDemo Web Component
 * Standalone snippet-level demo container.
 */
class HtcDemo extends HTMLElement {
    constructor() {
        super();
        this.dataset.rendered = "";
    }

    connectedCallback() {
        // Use setTimeout to ensure child elements are parsed
        setTimeout(() => {
            if (this.dataset.rendered) return;
            
            // Save content BEFORE clearing innerHTML
            const content = this.innerHTML.trim();
            const title = this.getAttribute('title') || '';
            const description = this.getAttribute('description') || '';
            
            this.dataset.rendered = "true";
            this.innerHTML = '';
            
            this.render(title, description, content);
            this.setupCopy(content);
        }, 0);
    }

    render(title, description, content) {
        this.innerHTML = `
            <div class="htc-demo-container">
                ${title ? `<h3 class="htc-demo-title">${title}</h3>` : ''}
                ${description ? `<p class="htc-demo-description">${description}</p>` : ''}
                
                <div class="htc-demo-preview">
                    ${content}
                </div>
                
                <div class="htc-demo-toolbar">
                    <span class="htc-demo-lang">HTML</span>
                    <button class="htc-demo-copy">Copy</button>
                </div>
                
                <div class="htc-demo-code">
                    <pre><code>${this.escapeHTML(content)}</code></pre>
                </div>
            </div>
        `;
    }

    setupCopy(content) {
        const btn = this.querySelector('.htc-demo-copy');
        if (!btn) return;
        
        btn.addEventListener('click', () => {
            navigator.clipboard.writeText(content).then(() => {
                const original = btn.textContent;
                btn.textContent = 'Copied!';
                btn.classList.add('is-copied');
                setTimeout(() => {
                    btn.textContent = original;
                    btn.classList.remove('is-copied');
                }, 2000);
            });
        });
    }

    escapeHTML(str) {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }
}

customElements.define('htc-demo', HtcDemo);
