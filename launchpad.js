const DEFAULT_APPS = []; // Initial leer gemäß Wunsch

const STORE_PRESETS = [
    { name: "Bitwarden", url: "https://vault.bitwarden.com", icon: "https://cdn.iconscout.com/icon/free/png-512/bitwarden-2752230-2285047.png", color: "#175DDC", target: "tab" },
    { name: "Super Productivity", url: "https://app.super-productivity.com/", icon: "https://play-lh.googleusercontent.com/ckQzrUqHuBBhK3pL8xNkJYVA1-SFyJofju6GZ6J1YIaYBPEdIxORctpAvJBHjLMrKIE", color: "#0B77D2", target: "tab" },
    { name: "QR-Generator", url: "https://qr1.at/", icon: "https://firmenbild.com/wp-content/uploads/qr1-300x300.png", color: "#101641", target: "tab" },
    { name: "Taschenrechner", url: "https://www.desmos.com/scientific", icon: "https://play-lh.googleusercontent.com/qOsTQjKRBsiEAANYQUnxm-vDuPlo8p3spDAzOgQ8xcDJqyqdVZxFVEhCWL5QpMRPXA=w600-h300-pc0xffffff-pd", color: "#106D1F", target: "tab" },
    { name: "Le Chat", url: "https://chat.mistral.ai/chat", icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/Mistral_AI_logo_%282025%E2%80%93%29.svg/1280px-Mistral_AI_logo_%282025%E2%80%93%29.svg.png", color: "#FFFFFF", target: "window" },
    { name: "Gemini", url: "https://gemini.google.com/app", icon: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Google_Gemini_icon_2025.svg/250px-Google_Gemini_icon_2025.svg.png", color: "#FFFFFF", target: "tab" },
    { name: "ChatGPT", url: "https://chatgpt.com/", icon: "https://static.vecteezy.com/system/resources/previews/021/059/825/non_2x/chatgpt-logo-chat-gpt-icon-on-green-background-free-vector.jpg", color: "#14B38B", target: "tab" },
    { name: "Perplexity", url: "https://www.perplexity.ai/", icon: "https://framerusercontent.com/images/gcMkPKyj2RX8EOEja8A1GWvCb7E.jpg?width=2000&height=2000", color: "#000000", target: "tab" },
    { name: "Mixboard", url: "https://labs.google.com/mixboard", icon: "https://play-lh.googleusercontent.com/zuMPsZBu1q4pZLjteoQQlnYk9nwRW8uOSd9hSJdrYrQpyffTaYIZwanvIkuWBNFYXC3vCkBPFYR2kzXYE50G-Q=w240-h480-rw", color: "#FFFFFF", target: "tab" },
    { name: "Classroomscreen", url: "https://classroomscreen.com/app/", icon: "https://cdn.asp.events/CLIENT_Ascentia_4E961A52_5056_B739_54289B84DF34E888/companyProfiles/70d75943-8b5c-11ef-b52106bd0f937899-logo.png", color: "#FFFFFF", target: "tab" },
    { name: "Ground News", url: "https://ground.news/", icon: "https://play-lh.googleusercontent.com/61Y1REKFBgC1C6YxQwZA56516gR1zCw-HIaNyP_WV_MnR6Fuofzd8-uWBHzKxZP7mwM", color: "#262626", target: "tab" },
    { name: "Maps", url: "https://osmand.net/map/", icon: "https://upload.wikimedia.org/wikipedia/commons/1/19/Osmand_logo.svg", color: "#FF8D0A", target: "tab" },
    { name: "NotebookLM", url: "https://notebooklm.google.com/", icon: "https://static.vecteezy.com/system/resources/previews/072/969/377/non_2x/google-notebook-lm-logo-icon-high-resolution-free-vector.jpg", color: "#FFFFFF", target: "tab" },
    { name: "Reading Coach", url: "https://coach.microsoft.com/webapp", icon: "https://store-images.s-microsoft.com/image/apps.51743.13927439358983804.253b6542-3250-4b63-aead-81dcd5979ad8.d07033ce-ba8c-44e4-8bf9-a69c1289f66c", color: "#36CDEF", target: "tab" },
    { name: "Pastebin", url: "https://kpaste.infomaniak.com/", icon: "https://cdn-1.webcatalog.io/catalog/kpaste/kpaste-icon-filled-256.png?v=1714774910842", color: "#FCA000", target: "tab" },
    { name: "File Transfer", url: "https://www.swisstransfer.com/de", icon: "https://play-lh.googleusercontent.com/QSNrEcnn4znoOzVTN52seBAs86_zokHXu8e3gMTj6aCZHEayvi7yARuv_bcx5xEeVek", color: "#5AB176", target: "tab" },
    { name: "Paint", url: "https://paint.adminforge.de/?lang=de", icon: "https://static.vecteezy.com/system/resources/previews/060/587/646/large_2x/paint-icon-logo-symbol-free-png.png", color: "#53B2E7", target: "tab" },
    { name: "EtherPad", url: "https://pad.adminforge.de/", icon: "https://cdn-1.webcatalog.io/catalog/etherpad/etherpad-icon-filled-256.png?v=1714774285699", color: "#50B690", target: "tab" },
    { name: "EtherCalc", url: "https://calc.adminforge.de/", icon: "https://cdn-1.webcatalog.io/catalog/ethercalc/ethercalc-icon-filled-256.png?v=1714774284501", color: "#003161", target: "tab" },
    { name: "Ecosia", url: "https://www.ecosia.org/", icon: "https://discuss.haiku-os.org/uploads/default/original/2X/9/918332cb46d6d24aeb4269a8cf797088edf85e11.png", color: "#63B9B0", target: "tab" }
];

let appState = {
    userApps: [],
    isEditing: false,
    isStoreOpen: false,
    activeEditIndex: -1
};

async function init() {
    const storage = await browser.storage.local.get('launchpad_v2');
    appState.userApps = storage.launchpad_v2?.apps || [...DEFAULT_APPS];
    render();
}

function render() {
    const grid = document.getElementById('main-grid');
    const title = document.getElementById('title-text');
    grid.innerHTML = '';
    
    title.textContent = appState.isStoreOpen ? "App Store" : "Launchpad";
    document.body.classList.toggle('is-editing', appState.isEditing);

    const itemsToRender = appState.isStoreOpen ? STORE_PRESETS : appState.userApps;

    // Anzeige des Willkommenstextes, wenn keine Apps vorhanden sind und der Store nicht offen ist
    if (!appState.isStoreOpen && appState.userApps.length === 0) {
        const welcomeMessage = document.createElement('div');
        welcomeMessage.className = 'welcome-text';
        welcomeMessage.innerHTML = `
            <p>Mit Launchpad können sie Ihre Lieblings-Web-Apps zentral aufrufen.</p>
            <p>Bitte fügen Sie eine neue Web-App über das Stiftsymbol oder den Store hinzu.</p>
        `;
        welcomeMessage.style.gridColumn = "1 / -1";
        welcomeMessage.style.textAlign = "center";
        welcomeMessage.style.padding = "40px 20px";
        welcomeMessage.style.color = "var(--text-muted)";
        welcomeMessage.style.fontSize = "14px";
        welcomeMessage.style.lineHeight = "1.6";
        grid.appendChild(welcomeMessage);
    }

    itemsToRender.forEach((app, idx) => {
        const item = document.createElement('div');
        item.className = 'item';

        if (!appState.isStoreOpen) {
            const del = document.createElement('div');
            del.className = 'delete-trigger';
            del.innerHTML = '✕';
            del.onclick = (e) => {
                e.stopPropagation();
                appState.userApps.splice(idx, 1);
                persist();
            };
            item.appendChild(del);
        }

        const iconBox = document.createElement('div');
        iconBox.className = 'icon-box';
        const color = app.color || "#444444";
        iconBox.style.backgroundColor = `${color}15`;
        iconBox.style.borderColor = color === "#FFFFFF" || color === "#ffffff" ? "var(--border-color)" : color;

        if (app.icon && (app.icon.startsWith('http') || app.icon.startsWith('https'))) {
            const img = document.createElement('img');
            img.src = app.icon;
            img.className = 'custom-img';
            img.onerror = () => iconBox.textContent = '🌐';
            iconBox.appendChild(img);
        } else {
            iconBox.textContent = app.icon || '🔗';
        }

        const nameLabel = document.createElement('div');
        nameLabel.className = 'item-name';
        nameLabel.textContent = app.name;

        item.appendChild(iconBox);
        item.appendChild(nameLabel);

        item.onclick = () => {
            if (appState.isStoreOpen) {
                appState.userApps.push({...app});
                appState.isStoreOpen = false;
                persist();
            } else if (appState.isEditing) {
                openModal(idx);
            } else {
                launchApp(app);
            }
        };

        grid.appendChild(item);
    });

    if (!appState.isStoreOpen && appState.isEditing) {
        const add = document.createElement('div');
        add.className = 'item add-btn';
        add.innerHTML = `<div class="icon-box" style="border: 2px dashed var(--text-muted); background: transparent; box-shadow: none;">+</div><div class="item-name">Neu</div>`;
        add.onclick = () => openModal();
        grid.appendChild(add);
    }
}

async function launchApp(app) {
    if (app.target === 'window') {
        browser.windows.create({
            url: app.url,
            type: "popup",
            width: 1000,
            height: 800
        });
    } else {
        browser.tabs.create({ url: app.url });
    }
}

async function persist() {
    await browser.storage.local.set({ launchpad_v2: { apps: appState.userApps } });
    render();
}

function openModal(index = -1) {
    appState.activeEditIndex = index;
    const app = index > -1 ? appState.userApps[index] : { name: '', url: '', icon: '', color: '#0060df', target: 'tab' };
    
    document.getElementById('inp-name').value = app.name;
    document.getElementById('inp-url').value = app.url;
    document.getElementById('inp-icon').value = app.icon;
    document.getElementById('inp-color').value = app.color;
    document.getElementById('inp-target').value = app.target;
    
    document.getElementById('modal-title').textContent = index > -1 ? "App bearbeiten" : "Neue App";
    document.getElementById('modal-overlay').style.display = 'flex';
}

document.getElementById('btn-edit').onclick = () => {
    appState.isEditing = !appState.isEditing;
    appState.isStoreOpen = false;
    document.getElementById('btn-edit').classList.toggle('active', appState.isEditing);
    render();
};

document.getElementById('btn-store').onclick = () => {
    appState.isStoreOpen = !appState.isStoreOpen;
    appState.isEditing = false;
    render();
};

document.getElementById('btn-cancel').onclick = () => {
    document.getElementById('modal-overlay').style.display = 'none';
};

document.getElementById('btn-save').onclick = () => {
    const data = {
        name: document.getElementById('inp-name').value || "Unbenannt",
        url: document.getElementById('inp-url').value || "https://",
        icon: document.getElementById('inp-icon').value,
        color: document.getElementById('inp-color').value,
        target: document.getElementById('inp-target').value
    };

    if (appState.activeEditIndex > -1) {
        appState.userApps[appState.activeEditIndex] = data;
    } else {
        appState.userApps.push(data);
    }

    document.getElementById('modal-overlay').style.display = 'none';
    persist();
};

init();