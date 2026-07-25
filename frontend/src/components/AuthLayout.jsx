/**
 * Shared split-panel shell for the Login and Register screens.
 *
 * The left panel is the design's signature element: a mocked static feed
 * of analysis-log lines, grounded directly in what this product actually
 * does (hash verdicts, YARA matches, MITRE mappings) rather than generic
 * marketing copy or a stock illustration. It's static content — no
 * fabricated "live" claim — with a single blinking cursor as the only
 * motion, so it reads as an idle console rather than a busy animation.
 */
const FEED_LINES = [
  { time: '14:02:11', text: 'SHA256 a3f1c9…9e2c41  verdict: clean', tone: 'muted' },
  { time: '14:02:14', text: 'SHA256 88bde2…41afc0  packed section detected', tone: 'high' },
  { time: '14:02:14', text: 'entropy(.text) = 7.91  threshold exceeded', tone: 'high' },
  { time: '14:02:19', text: 'YARA match: Trojan_Generic_Kit  severity: high', tone: 'high' },
  { time: '14:02:21', text: 'IOC extracted: 5 domains, 2 mutexes', tone: 'medium' },
  { time: '14:02:23', text: 'MITRE T1055 — Process Injection  mapped', tone: 'muted' },
  { time: '14:02:26', text: 'threat score: 82 / 100', tone: 'high' },
]

const toneClass = {
  muted: 'text-text-muted',
  medium: 'text-severity-medium',
  high: 'text-severity-high',
}

export default function AuthLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-void">
      {/* Signature panel — hidden below lg to keep the form the priority on mobile */}
      <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden border-r border-border-subtle bg-panel-solid p-12 lg:flex">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'radial-gradient(circle, #4FD8D1 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
          aria-hidden="true"
        />

        <div className="relative">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
            <span className="font-mono text-sm tracking-widest text-text-muted">
              AUTOMALX
            </span>
          </div>
          <h1 className="mt-8 max-w-md font-mono text-3xl font-medium leading-tight text-text-primary">
            Static analysis for
            <br />
            Windows PE files.
          </h1>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-text-muted">
            Upload once. Get hashes, PE structure, entropy, IOCs, YARA
            matches, MITRE ATT&CK mapping, and a threat score — without
            ever executing the sample.
          </p>
        </div>

        <div className="relative rounded-lg border border-border-subtle bg-void/60 p-4 shadow-panel">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-wider text-text-faint">
            Sample analysis log
          </p>
          <div className="space-y-1.5 font-mono text-xs">
            {FEED_LINES.map((line, i) => (
              <div key={i} className="flex gap-3">
                <span className="shrink-0 text-text-faint">{line.time}</span>
                <span className={toneClass[line.tone]}>{line.text}</span>
              </div>
            ))}
            <div className="flex gap-3">
              <span className="shrink-0 text-text-faint">14:02:27</span>
              <span className="text-text-muted">
                <span className="animate-pulse">▍</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex w-full flex-col items-center justify-center px-6 py-12 lg:w-1/2">
        <div className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-2 lg:hidden">
            <span className="h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
            <span className="font-mono text-sm tracking-widest text-text-muted">
              AUTOMALX
            </span>
          </div>
          {children}
        </div>
      </div>
    </div>
  )
}
