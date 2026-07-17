import { useEffect, useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import ttmbLogo from '../assets/ttmb-logo.png'

// In de publieke webdemo toont de server via /api/demo dat alle gegevens
// fictief zijn en periodiek gewist worden. In de desktop-app bestaat het
// endpoint niet en blijft de banner weg.
function useDemoInfo(): { demo: boolean; resetMinuten: number } | null {
  const [info, setInfo] = useState<{ demo: boolean; resetMinuten: number } | null>(null)
  useEffect(() => {
    if (window.tapwijs) return
    fetch('/api/demo')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.demo && setInfo(d))
      .catch(() => undefined)
  }, [])
  return info
}

const nav = [
  { to: '/', label: 'Overzicht', exact: true },
  { to: '/dranken', label: 'Dranken en prijzen' },
  { to: '/volumes', label: 'Volumes en verpakking' },
  { to: '/forfaits', label: 'Forfaits' },
  { to: '/feesten', label: 'Feesten' },
  { to: '/inzichten', label: 'Inzichten' },
  { to: '/instellingen', label: 'Instellingen' },
  { to: '/over', label: 'Over' }
]

export default function Layout(): JSX.Element {
  const demoInfo = useDemoInfo()
  return (
    <div className="h-full flex flex-col">
      {demoInfo && (
        <div className="shrink-0 bg-amber-500 text-white text-sm text-center px-4 py-2">
          <strong>Demo-omgeving</strong> — alle gegevens zijn fictief en worden elke{' '}
          {demoInfo.resetMinuten} minuten gewist. Geen echte data, geen productieomgeving.
        </div>
      )}
      <div className="flex-1 min-h-0 flex">
      <aside className="w-60 shrink-0 bg-white border-r border-cream-deep flex flex-col">
        <div className="px-5 py-6">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-xl bg-amber-500 text-white grid place-items-center font-display text-lg shadow-soft">
              T
            </div>
            <div>
              <div className="font-display text-lg leading-none text-ink">Tapwijs</div>
              <div className="text-[11px] text-ink-faint">drank · forfait · marge</div>
            </div>
          </div>
        </div>
        <nav className="flex-1 px-3 space-y-1">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.exact}
              className={({ isActive }) =>
                `block rounded-xl px-3 py-2 text-sm transition-colors ${
                  isActive
                    ? 'bg-amber-50 text-amber-700 font-medium'
                    : 'text-ink-soft hover:bg-cream-deep'
                }`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="px-5 py-4 border-t border-cream-deep">
          <div className="text-[11px] text-ink-faint mb-1.5">Gemaakt door</div>
          <img src={ttmbLogo} alt="To the Moon and Back" className="h-7 w-auto opacity-90" />
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto px-8 py-8">
          <Outlet />
        </div>
      </main>
      </div>
    </div>
  )
}
