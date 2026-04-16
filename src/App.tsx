import { useCounter } from './hooks/useCounter';

function App() {
  const { count, increment, decrement, reset } = useCounter();

  return (
    <div className="min-h-screen flex flex-col">
      {/* TopAppBar - Mobile */}
      <header className="fixed top-0 w-full z-50 bg-surface/85 dark:bg-[#191c1e]/85 backdrop-blur-xl flex items-center justify-between px-8 py-6 max-w-screen-xl mx-auto md:hidden">
        <div className="text-sm font-semibold tracking-[0.2em] uppercase text-on-surface-variant">
          SAYAÇ
        </div>
        <button
          aria-label="Sıfırla"
          onClick={reset}
          className="text-primary hover:opacity-70 transition-opacity active:scale-95 transition-transform"
        >
          <span className="material-symbols-outlined">rotate_left</span>
        </button>
      </header>

      <div className="flex flex-1 pt-[88px] md:pt-0">
        {/* SideNavBar - Web */}
        <nav className="hidden md:flex flex-col h-screen p-6 w-64 border-r-0 bg-surface-container-low shadow-[20px_0_40px_rgba(25,28,30,0.04)] fixed left-0 top-0 z-40">
          <div className="mb-12">
            <h1 className="text-xl font-bold tracking-tight text-on-surface">SAYAÇ</h1>
            <p className="font-body text-sm font-medium text-on-surface-variant">Ethereal Precision</p>
          </div>
          <ul className="flex flex-col gap-4">
            <li>
              <a className="flex items-center gap-3 px-4 py-3 text-primary font-bold border-r-4 border-primary bg-surface transition-all duration-300 cursor-pointer" href="#">
                <span className="material-symbols-outlined">add_circle</span>
                <span className="font-label">Sayaç</span>
              </a>
            </li>
            <li>
              <a className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface transition-all duration-300 cursor-pointer" href="#">
                <span className="material-symbols-outlined">history</span>
                <span className="font-label">Geçmiş</span>
              </a>
            </li>
            <li>
              <a className="flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:bg-surface transition-all duration-300 cursor-pointer" href="#">
                <span className="material-symbols-outlined">settings</span>
                <span className="font-label">Ayarlar</span>
              </a>
            </li>
          </ul>
        </nav>

        {/* Main Content */}
        <main className="flex-1 flex flex-col items-center justify-center p-6 md:ml-64 relative w-full max-w-screen-xl mx-auto">
          {/* Contextual Header for Web */}
          <div className="absolute top-8 right-8 hidden md:block">
            <button
              aria-label="Sıfırla"
              onClick={reset}
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-surface-container-high text-primary hover:opacity-70 transition-opacity active:scale-95 transition-transform cursor-pointer"
            >
              <span className="material-symbols-outlined text-[1.25rem]">rotate_left</span>
              <span className="font-label text-sm font-medium">Sıfırla</span>
            </button>
          </div>

          {/* The Counter Card */}
          <div className="glass-panel w-full max-w-md rounded-[1.5rem] p-12 flex flex-col items-center justify-center shadow-[0_20px_40px_rgba(25,28,30,0.04)] relative overflow-hidden group">
            {/* Ambient Glow Effect */}
            <div className="absolute inset-0 bg-primary/5 rounded-[1.5rem] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl -z-10 pointer-events-none"></div>

            {/* Number Display */}
            <div className="text-[7rem] md:text-[9rem] font-bold leading-none tracking-[-0.02em] text-on-surface mb-16 select-none font-headline">
              {count}
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-8 w-full">
              {/* Minus Button */}
              <button
                aria-label="Azalt"
                onClick={decrement}
                className="w-[56px] h-[56px] rounded-full bg-surface-container-high flex items-center justify-center text-primary hover:opacity-80 active:scale-95 transition-all shadow-sm cursor-pointer"
              >
                <span className="material-symbols-outlined text-[2rem]" style={{ fontVariationSettings: "'FILL' 1" }}>remove</span>
              </button>

              {/* Plus Button */}
              <button
                aria-label="Artır"
                onClick={increment}
                className="w-[80px] h-[80px] rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-on-primary shadow-lg hover:shadow-xl active:scale-[0.96] transition-all hover:brightness-110 cursor-pointer"
              >
                <span className="material-symbols-outlined text-[3rem]" style={{ fontVariationSettings: "'FILL' 1" }}>add</span>
              </button>
            </div>
          </div>

          {/* Mobile Reset Button */}
          <button
            onClick={reset}
            className="mt-12 flex items-center gap-2 px-8 py-4 rounded-full bg-surface-container-highest text-on-surface-variant md:hidden hover:bg-surface-dim transition-colors active:scale-95 cursor-pointer"
          >
            <span className="material-symbols-outlined">rotate_left</span>
            <span className="font-label text-sm font-medium uppercase tracking-wider">Sıfırla</span>
          </button>
        </main>
      </div>
    </div>
  );
}

export default App;
