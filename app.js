// ============================================================
// HACKERMAP — Simulated Global Cyber Activity (synthetic data only)
// ============================================================

// --- CONFIG ---
const CONFIG = {
    ATTACK_INTERVAL_MS: 900,
    BURST_CHANCE: 0.15,
    BURST_COUNT: 4,
    MAX_ARCS: 70,
    MAX_FEED_ITEMS: 50,
    ARC_FLIGHT_TIME: 2200,
    ARC_DASH_LENGTH: 0.5,
    ARC_DASH_GAP: 0.25,
    ARC_STROKE: 0.4,
    STATS_INTERVAL_MS: 2000,
    MAX_HISTORY: 600,
    GLOBE_ROTATE_SPEED: 0.3,
};

// Pinned to three-globe major 2 (the range globe.gl@2.46.2 depends on) so textures
// can't change underneath us with a breaking release.
const TEXTURE_BASE = 'https://cdn.jsdelivr.net/npm/three-globe@2/example/img';

// --- ATTACK TYPES ---
const ATTACK_TYPES = [
    { name: 'DDoS',        weight: 25, color: '#ff0040', badge: 'ddos',       ports: [80, 443, 53, 8080] },
    { name: 'Port Scan',   weight: 20, color: '#00ff41', badge: 'portscan',   ports: [0] },
    { name: 'Brute Force', weight: 20, color: '#ff6600', badge: 'bruteforce', ports: [22, 3389, 21, 23] },
    { name: 'Malware',     weight: 15, color: '#bf00ff', badge: 'malware',    ports: [445, 8080, 4444, 6667] },
    { name: 'SQLi',        weight: 12, color: '#00ccff', badge: 'sqli',       ports: [3306, 5432, 1433, 80] },
    { name: 'XSS',         weight: 8,  color: '#e6e600', badge: 'xss',        ports: [80, 443, 8080, 8443] },
];

// --- GEO LOCATIONS ---
const LOCATIONS = [
    { lat: 39.9, lng: 116.4, country: 'China', city: 'Beijing', flag: '🇨🇳', sw: 9, tw: 2 },
    { lat: 31.2, lng: 121.5, country: 'China', city: 'Shanghai', flag: '🇨🇳', sw: 7, tw: 3 },
    { lat: 23.1, lng: 113.3, country: 'China', city: 'Guangzhou', flag: '🇨🇳', sw: 6, tw: 2 },
    { lat: 55.8, lng: 37.6, country: 'Russia', city: 'Moscow', flag: '🇷🇺', sw: 8, tw: 2 },
    { lat: 59.9, lng: 30.3, country: 'Russia', city: 'St Petersburg', flag: '🇷🇺', sw: 5, tw: 1 },
    { lat: 37.5, lng: -122.0, country: 'USA', city: 'San Jose', flag: '🇺🇸', sw: 3, tw: 9 },
    { lat: 40.7, lng: -74.0, country: 'USA', city: 'New York', flag: '🇺🇸', sw: 3, tw: 8 },
    { lat: 39.0, lng: -77.5, country: 'USA', city: 'Ashburn', flag: '🇺🇸', sw: 2, tw: 10 },
    { lat: 47.6, lng: -122.3, country: 'USA', city: 'Seattle', flag: '🇺🇸', sw: 2, tw: 7 },
    { lat: 33.7, lng: -84.4, country: 'USA', city: 'Atlanta', flag: '🇺🇸', sw: 2, tw: 6 },
    { lat: 51.5, lng: -0.1, country: 'UK', city: 'London', flag: '🇬🇧', sw: 3, tw: 7 },
    { lat: 50.1, lng: 8.7, country: 'Germany', city: 'Frankfurt', flag: '🇩🇪', sw: 3, tw: 8 },
    { lat: 52.5, lng: 13.4, country: 'Germany', city: 'Berlin', flag: '🇩🇪', sw: 2, tw: 5 },
    { lat: 48.9, lng: 2.3, country: 'France', city: 'Paris', flag: '🇫🇷', sw: 3, tw: 6 },
    { lat: 35.7, lng: 139.7, country: 'Japan', city: 'Tokyo', flag: '🇯🇵', sw: 2, tw: 7 },
    { lat: 37.6, lng: 127.0, country: 'S. Korea', city: 'Seoul', flag: '🇰🇷', sw: 3, tw: 6 },
    { lat: 39.0, lng: 125.8, country: 'N. Korea', city: 'Pyongyang', flag: '🇰🇵', sw: 6, tw: 0 },
    { lat: 35.7, lng: 51.4, country: 'Iran', city: 'Tehran', flag: '🇮🇷', sw: 6, tw: 1 },
    { lat: 25.0, lng: 55.3, country: 'UAE', city: 'Dubai', flag: '🇦🇪', sw: 2, tw: 4 },
    { lat: 1.3, lng: 103.8, country: 'Singapore', city: 'Singapore', flag: '🇸🇬', sw: 2, tw: 6 },
    { lat: 19.1, lng: 72.9, country: 'India', city: 'Mumbai', flag: '🇮🇳', sw: 5, tw: 4 },
    { lat: 28.6, lng: 77.2, country: 'India', city: 'Delhi', flag: '🇮🇳', sw: 4, tw: 3 },
    { lat: -23.5, lng: -46.6, country: 'Brazil', city: 'São Paulo', flag: '🇧🇷', sw: 5, tw: 3 },
    { lat: 52.2, lng: 21.0, country: 'Poland', city: 'Warsaw', flag: '🇵🇱', sw: 3, tw: 3 },
    { lat: 50.4, lng: 30.5, country: 'Ukraine', city: 'Kyiv', flag: '🇺🇦', sw: 4, tw: 3 },
    { lat: 41.0, lng: 29.0, country: 'Turkey', city: 'Istanbul', flag: '🇹🇷', sw: 4, tw: 2 },
    { lat: -33.9, lng: 18.4, country: 'S. Africa', city: 'Cape Town', flag: '🇿🇦', sw: 2, tw: 3 },
    { lat: 60.2, lng: 24.9, country: 'Finland', city: 'Helsinki', flag: '🇫🇮', sw: 1, tw: 4 },
    { lat: 45.5, lng: -73.6, country: 'Canada', city: 'Montreal', flag: '🇨🇦', sw: 2, tw: 5 },
    { lat: -33.8, lng: 151.2, country: 'Australia', city: 'Sydney', flag: '🇦🇺', sw: 2, tw: 5 },
    { lat: 22.3, lng: 114.2, country: 'Hong Kong', city: 'Hong Kong', flag: '🇭🇰', sw: 4, tw: 5 },
    { lat: 25.0, lng: 121.5, country: 'Taiwan', city: 'Taipei', flag: '🇹🇼', sw: 3, tw: 5 },
    { lat: 59.3, lng: 18.1, country: 'Sweden', city: 'Stockholm', flag: '🇸🇪', sw: 2, tw: 4 },
    { lat: 55.7, lng: 12.6, country: 'Denmark', city: 'Copenhagen', flag: '🇩🇰', sw: 1, tw: 3 },
    { lat: 48.2, lng: 16.4, country: 'Austria', city: 'Vienna', flag: '🇦🇹', sw: 1, tw: 3 },
    { lat: 4.6, lng: -74.1, country: 'Colombia', city: 'Bogotá', flag: '🇨🇴', sw: 3, tw: 2 },
    { lat: 14.6, lng: 121.0, country: 'Philippines', city: 'Manila', flag: '🇵🇭', sw: 3, tw: 2 },
    { lat: 3.1, lng: 101.7, country: 'Malaysia', city: 'Kuala Lumpur', flag: '🇲🇾', sw: 2, tw: 2 },
    { lat: 13.8, lng: 100.5, country: 'Thailand', city: 'Bangkok', flag: '🇹🇭', sw: 3, tw: 2 },
    { lat: 21.0, lng: 105.9, country: 'Vietnam', city: 'Hanoi', flag: '🇻🇳', sw: 5, tw: 1 },
];

// --- SEVERITY LEVELS ---
const SEVERITIES = [
    { name: 'low', weight: 30 },
    { name: 'medium', weight: 35 },
    { name: 'high', weight: 25 },
    { name: 'critical', weight: 10 },
];

// --- UTILS ---
function weightedRandom(items, key = 'weight') {
    const total = items.reduce((s, i) => s + i[key], 0);
    let r = Math.random() * total;
    for (const item of items) {
        r -= item[key];
        if (r <= 0) return item;
    }
    return items[items.length - 1];
}

function randomFrom(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
}

function generateIP() {
    // RFC 5737 TEST-NET ranges are reserved for documentation and examples.
    const network = randomFrom(['192.0.2', '198.51.100', '203.0.113']);
    return `${network}.${Math.floor(Math.random() * 254) + 1}`;
}

function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, character => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
    })[character]);
}

function formatTime(d) {
    return d.toTimeString().slice(0, 8);
}

function padZero(n) {
    return String(n).padStart(2, '0');
}

// --- ATTACK SIMULATOR ---
class AttackSimulator {
    generateAttack() {
        const src = weightedRandom(LOCATIONS, 'sw');
        let tgt = weightedRandom(LOCATIONS, 'tw');
        // Avoid same city
        let tries = 0;
        while (tgt === src && tries < 5) { tgt = weightedRandom(LOCATIONS, 'tw'); tries++; }

        const type = weightedRandom(ATTACK_TYPES);
        const severity = weightedRandom(SEVERITIES);
        const port = type.name === 'Port Scan'
            ? Math.floor(Math.random() * 65535) + 1
            : randomFrom(type.ports);

        return {
            id: Math.random().toString(36).slice(2, 10),
            timestamp: new Date(),
            type: type.name,
            color: type.color,
            badge: type.badge,
            severity: severity.name,
            srcLat: src.lat + (Math.random() - 0.5) * 2,
            srcLng: src.lng + (Math.random() - 0.5) * 2,
            srcCountry: src.country,
            srcCity: src.city,
            srcFlag: src.flag,
            srcIP: generateIP(),
            tgtLat: tgt.lat + (Math.random() - 0.5) * 2,
            tgtLng: tgt.lng + (Math.random() - 0.5) * 2,
            tgtCountry: tgt.country,
            tgtCity: tgt.city,
            tgtFlag: tgt.flag,
            tgtIP: generateIP(),
            port,
        };
    }
}

// --- APP STATE ---
const simulator = new AttackSimulator();
let activeArcs = [];
let attackHistory = [];
let totalCount = 0;
let startTime = Date.now();
let globe;

// --- GLOBE INIT ---
function initGlobe() {
    const container = document.getElementById('globe-container');

    if (!container) {
        console.error('HackerMap: required #globe-container element is missing.');
        return false;
    }

    if (typeof Globe !== 'function') {
        const notice = document.createElement('div');
        notice.className = 'runtime-error';
        notice.textContent = 'The globe library could not be loaded. Check your connection and reload the page.';
        container.appendChild(notice);
        return false;
    }

    try {
        globe = Globe()(container)
            .globeImageUrl(`${TEXTURE_BASE}/earth-night.jpg`)
            .bumpImageUrl(`${TEXTURE_BASE}/earth-topology.png`)
            .backgroundColor('rgba(0,0,0,0)')
            .atmosphereColor('#00ff41')
            .atmosphereAltitude(0.2)
            .arcStartLat(d => d.srcLat)
            .arcStartLng(d => d.srcLng)
            .arcEndLat(d => d.tgtLat)
            .arcEndLng(d => d.tgtLng)
            .arcColor(d => d.color)
            .arcDashLength(CONFIG.ARC_DASH_LENGTH)
            .arcDashGap(CONFIG.ARC_DASH_GAP)
            .arcDashAnimateTime(CONFIG.ARC_FLIGHT_TIME)
            .arcStroke(CONFIG.ARC_STROKE)
            .arcsTransitionDuration(0)
            .arcLabel(d => `
                <div class="globe-tooltip">
                    <strong>${escapeHtml(d.type)}</strong>
                    <div>${escapeHtml(d.srcFlag)} ${escapeHtml(d.srcIP)} → ${escapeHtml(d.tgtFlag)} ${escapeHtml(d.tgtIP)}</div>
                    <small>Port ${escapeHtml(d.port)} · ${escapeHtml(d.severity.toUpperCase())}</small>
                </div>
            `)
            .pointOfView({ lat: 20, lng: 10, altitude: 2.2 });

        const controls = globe.controls();
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        controls.autoRotate = !reduceMotion;
        controls.autoRotateSpeed = CONFIG.GLOBE_ROTATE_SPEED;
        controls.enableDamping = !reduceMotion;

        handleResize();
        return true;
    } catch (error) {
        console.error('HackerMap: globe initialization failed.', error);
        const notice = document.createElement('div');
        notice.className = 'runtime-error';
        notice.setAttribute('role', 'alert');
        notice.textContent = 'The 3D globe could not be initialized. Check browser WebGL support and reload the page.';
        container.replaceChildren(notice);
        globe = null;
        return false;
    }
}

function handleResize() {
    if (!globe) return;
    const container = document.getElementById('globe-container');
    if (!container) return;

    const width = Math.max(1, Math.floor(container.clientWidth));
    const height = Math.max(1, Math.floor(container.clientHeight));
    globe.width(width);
    globe.height(height);
}

// --- ARC MANAGEMENT ---
function addArc(attack) {
    activeArcs.push(attack);
    if (activeArcs.length > CONFIG.MAX_ARCS) {
        activeArcs = activeArcs.slice(-CONFIG.MAX_ARCS);
    }
    globe.arcsData(activeArcs);
}

// --- FEED PANEL ---
const feedList = document.getElementById('feed-list');

function addFeedItem(attack) {
    const el = document.createElement('div');
    el.className = 'feed-item feed-new';

    const time = document.createElement('div');
    time.className = 'feed-time';
    time.textContent = formatTime(attack.timestamp);

    const route = document.createElement('div');
    route.className = 'feed-route';

    const sourceFlag = document.createTextNode(`${attack.srcFlag} `);
    const sourceIp = document.createElement('span');
    sourceIp.className = 'feed-ip';
    sourceIp.textContent = attack.srcIP;

    const arrow = document.createElement('span');
    arrow.className = 'arrow';
    arrow.textContent = '→';

    const targetFlag = document.createTextNode(` ${attack.tgtFlag} `);
    const targetIp = document.createElement('span');
    targetIp.className = 'feed-ip';
    targetIp.textContent = attack.tgtIP;

    const badge = document.createElement('span');
    badge.className = `feed-badge badge-${attack.badge}`;
    badge.textContent = attack.type;

    const port = document.createElement('span');
    port.className = 'feed-port';
    port.textContent = `:${attack.port}`;

    route.append(sourceFlag, sourceIp, arrow, targetFlag, targetIp, badge, port);
    el.append(time, route);

    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.setAttribute('aria-label', `Focus globe on simulated target ${attack.tgtCity}, ${attack.tgtCountry}`);

    const focusTarget = () => {
        if (globe) globe.pointOfView({ lat: attack.tgtLat, lng: attack.tgtLng, altitude: 1.5 }, 1000);
    };
    el.addEventListener('click', focusTarget);
    el.addEventListener('keydown', event => {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            focusTarget();
        }
    });

    feedList.prepend(el);

    // Remove glow after animation
    setTimeout(() => el.classList.remove('feed-new'), 1500);

    // Cap feed items
    while (feedList.children.length > CONFIG.MAX_FEED_ITEMS) {
        feedList.removeChild(feedList.lastChild);
    }
}

// --- STATS ---
function recordAttack(attack) {
    attackHistory.push(attack);
    if (attackHistory.length > CONFIG.MAX_HISTORY) {
        attackHistory = attackHistory.slice(-CONFIG.MAX_HISTORY);
    }
    totalCount++;
}

function updateStats() {
    // Attacks per minute
    const now = Date.now();
    const oneMinAgo = now - 60000;
    const recentCount = attackHistory.filter(a => a.timestamp.getTime() > oneMinAgo).length;
    document.getElementById('attacks-per-min').textContent = recentCount;
    document.getElementById('total-attacks').textContent = totalCount.toLocaleString();

    // Uptime
    const elapsed = Math.floor((now - startTime) / 1000);
    const h = padZero(Math.floor(elapsed / 3600));
    const m = padZero(Math.floor((elapsed % 3600) / 60));
    const s = padZero(elapsed % 60);
    document.getElementById('uptime').textContent = `${h}:${m}:${s}`;

    // Top countries
    updateBarChart('top-countries', countBy(attackHistory, 'srcCountry'), 5, '#00ff41');

    // Top attack types
    const typeCounts = countBy(attackHistory, 'type');
    const typeColors = {};
    ATTACK_TYPES.forEach(t => typeColors[t.name] = t.color);
    updateBarChart('top-types', typeCounts, 5, typeColors);

    // Top ports
    updateBarChart('top-ports', countBy(attackHistory, 'port'), 5, '#00ccff');
}

function countBy(arr, key) {
    const map = {};
    arr.forEach(a => {
        const k = a[key];
        map[k] = (map[k] || 0) + 1;
    });
    return map;
}

function updateBarChart(containerId, data, limit, colors) {
    const container = document.getElementById(containerId);
    const sorted = Object.entries(data).sort((a, b) => b[1] - a[1]).slice(0, limit);
    const max = sorted.length ? sorted[0][1] : 1;

    container.replaceChildren();
    sorted.forEach(([label, count]) => {
        const pct = Math.round((count / max) * 100);
        const color = typeof colors === 'string' ? colors : (colors[label] || '#00ff41');

        const row = document.createElement('div');
        row.className = 'stat-row';

        const labelEl = document.createElement('span');
        labelEl.className = 'stat-row-label';
        labelEl.textContent = label;

        const barBg = document.createElement('div');
        barBg.className = 'stat-bar-bg';

        const barFill = document.createElement('div');
        barFill.className = 'stat-bar-fill';
        barFill.style.width = `${pct}%`;
        barFill.style.background = color;
        barFill.style.color = color;

        barBg.appendChild(barFill);

        const countEl = document.createElement('span');
        countEl.className = 'stat-row-count';
        countEl.textContent = String(count);

        row.append(labelEl, barBg, countEl);
        container.appendChild(row);
    });
}

// --- MAIN LOOP ---
let attackTimer = null;
let statsTimer = null;
let pendingBurstTimers = [];
let resizeObserver = null;

function processAttack() {
    if (!globe) return;
    const attack = simulator.generateAttack();
    addArc(attack);
    addFeedItem(attack);
    recordAttack(attack);
}

function startSimulation() {
    if (attackTimer !== null) return;

    attackTimer = window.setInterval(() => {
        processAttack();

        if (Math.random() < CONFIG.BURST_CHANCE) {
            for (let i = 0; i < CONFIG.BURST_COUNT; i++) {
                const timer = window.setTimeout(() => {
                    pendingBurstTimers = pendingBurstTimers.filter(id => id !== timer);
                    processAttack();
                }, (i + 1) * 150);
                pendingBurstTimers.push(timer);
            }
        }
    }, CONFIG.ATTACK_INTERVAL_MS);

    statsTimer = window.setInterval(updateStats, CONFIG.STATS_INTERVAL_MS);
    updateStats();
}

function stopSimulation() {
    if (attackTimer !== null) window.clearInterval(attackTimer);
    if (statsTimer !== null) window.clearInterval(statsTimer);
    attackTimer = null;
    statsTimer = null;
    pendingBurstTimers.forEach(window.clearTimeout);
    pendingBurstTimers = [];
}

function init() {
    if (!initGlobe()) return;
    startSimulation();

    const container = document.getElementById('globe-container');
    if ('ResizeObserver' in window && container) {
        resizeObserver = new ResizeObserver(handleResize);
        resizeObserver.observe(container);
    } else {
        window.addEventListener('resize', handleResize, { passive: true });
    }

    // Pause when the tab is hidden so timers and arcs don't pile up in the background.
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) stopSimulation();
        else startSimulation();
    });

    window.addEventListener('pagehide', stopSimulation);
    // Restore after back/forward-cache navigation.
    window.addEventListener('pageshow', event => {
        if (event.persisted && !document.hidden) startSimulation();
    });
}

init();
