# HackerMap

HackerMap is a browser-based visualization of **synthetic cybersecurity events**. It renders simulated source-to-destination routes on an interactive 3D globe and summarizes generated events in a live feed.

> [!IMPORTANT]
> **Simulation only — not a threat-intelligence product.** HackerMap does not receive real threat telemetry, ingest real network telemetry, identify real attackers, monitor infrastructure, scan hosts, contact honeypots, or execute attacks. Events, IP addresses, locations, ports, severities, and statistics are generated locally in the browser and are illustrative only.

## Features

- Interactive 3D globe with animated event routes.
- Simulated DDoS, port-scan, brute-force, malware, SQL injection, and XSS categories.
- Synthetic source and destination locations, ports, severity levels, and timestamps.
- Live event feed with keyboard-accessible controls to focus the globe on a simulated destination.
- Aggregate counters for events per minute, total events, uptime, top simulated origins, event types, and ports.
- Bounded event history, feed entries, globe arcs, and burst timers.
- Responsive layout and reduced-motion support.
- No backend, database, account system, or build step.

## Run locally

### Requirements

- A modern browser with WebGL support.
- Python 3 for the local static server.
- Node.js 20 or newer for repository checks.

### Start the application

```bash
git clone https://github.com/krishnashahane/hackermap.git
cd hackermap
python3 -m http.server 8080
```

Open [http://127.0.0.1:8080](http://127.0.0.1:8080).

Use any static HTTP server if preferred. Opening `index.html` directly with a `file://` URL is not recommended.

### Runtime dependency and network access

The 3D globe is loaded from the version-pinned [globe.gl 2.46.2 package on jsDelivr](https://www.jsdelivr.com/package/npm/globe.gl). Globe textures are loaded from the compatible `three-globe@2` package. Google Fonts provides the interface typography.

An internet connection is required for the full visualization. If a CDN is blocked or unavailable, the globe cannot initialize and the page displays an explanatory error. The application has no API or backend dependency.

## How the simulation works

1. The browser selects source and destination locations from a fixed in-code dataset.
2. It selects an event category and severity using weighted random selection.
3. It generates documentation-only IP addresses and a destination port.
4. It draws the synthetic event as an animated arc and adds it to the feed.
5. It updates aggregate statistics on a fixed interval.

Generated IP addresses use the documentation-only ranges reserved by [RFC 5737](https://www.rfc-editor.org/rfc/rfc5737):

- `192.0.2.0/24`
- `198.51.100.0/24`
- `203.0.113.0/24`

These addresses are not public attacker or victim addresses. Geographic labels are illustrative and must not be interpreted as attribution.

## Project structure

```text
hackermap/
├── .github/
│   ├── dependabot.yml
│   └── workflows/
│       ├── codeql.yml
│       └── quality.yml
├── tests/
│   └── quality.test.mjs
├── app.js
├── index.html
├── style.css
├── package.json
├── SECURITY.md
├── README.md
└── LICENSE
```

## Quality checks

The project uses Node.js built-in tooling and does not require installing npm packages.

```bash
npm run check
npm test
```

- `npm run check` checks JavaScript syntax.
- `npm test` runs automated quality and security-invariant tests.

GitHub Actions runs quality checks for pushes and pull requests targeting `main`. CodeQL performs scheduled and change-triggered static analysis of the JavaScript code. Dependabot checks GitHub Actions and npm dependencies for updates.

## Security

Current controls include:

- A restrictive Content Security Policy with a version-pinned globe.gl script source.
- No `eval()`, `new Function()`, or dynamic HTML injection for feed and chart rendering.
- HTML escaping for values passed into globe tooltip markup.
- DOM text APIs for generated feed and statistics content.
- Documentation-only IP address ranges instead of real public IPs.
- Bounded event history, feed items, and active globe arcs.
- Cleanup of simulation intervals and pending burst timers.
- Pausing the simulation when the browser tab is hidden and resuming when it becomes visible.
- Reduced-motion behavior for users who request less animation.

See [SECURITY.md](SECURITY.md) for vulnerability reporting guidance.

### Caching

The application does not register a service worker or maintain an application-managed Cache Storage, IndexedDB, or local-storage cache. Local CSS and JavaScript assets use a version query string tied to `package.json` so browsers request fresh assets after a release.

If a browser displays an older deployment, perform a hard refresh:

- macOS: `Cmd + Shift + R`
- Windows/Linux: `Ctrl + Shift + R`

If stale files persist, purge the cache at the static hosting provider or CDN serving the deployment. Cache headers are controlled by that hosting layer, not by this browser-only application.

### Production hosting

Configure HTTP response headers at the hosting layer. Recommended headers include:

- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- A restrictive `Permissions-Policy`
- A response-header Content Security Policy with an appropriate `frame-ancestors` directive

The `frame-ancestors` directive is not enforced when delivered through a CSP meta element. Review the CSP against the actual hosting environment before deployment.

## Limitations

- Events and metrics are generated in the browser; they are not real-world observations.
- The fixed location dataset is illustrative and does not establish the origin of cyber activity.
- The globe requires WebGL and external CDN access.
- This is a static, single-browser simulation with no server-side persistence or shared live state.

## License

Distributed under the MIT License. See [LICENSE](LICENSE).
