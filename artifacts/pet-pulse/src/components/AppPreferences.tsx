import { useEffect, useRef, useState } from 'react';

type OpenPanel = 'support' | 'install' | null;

type Theme = 'light' | 'dark';

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export function initialTheme(): Theme {
  try {
    return localStorage.getItem('petpulse-theme') === 'dark' ? 'dark' : 'light';
  } catch (error) {
    console.warn('No se pudo leer la preferencia de tema.', error);
    return 'light';
  }
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#142d28' : '#f6f3ea');
  try {
    localStorage.setItem('petpulse-theme', theme);
  } catch (error) {
    console.warn('No se pudo guardar la preferencia de tema.', error);
  }
}

export function AppPreferences() {
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const [installPrompt, setInstallPrompt] = useState<InstallPromptEvent | null>(null);
  const [installError, setInstallError] = useState(false);
  const [installed, setInstalled] = useState(() => window.matchMedia('(display-mode: standalone)').matches);
  const [openPanel, setOpenPanel] = useState<OpenPanel>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  useEffect(() => {
    if (!openPanel) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) setOpenPanel(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenPanel(null);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [openPanel]);

  const toggle = (panel: Exclude<OpenPanel, null>) => setOpenPanel(openPanel === panel ? null : panel);

  useEffect(() => {
    const onPrompt = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event as InstallPromptEvent);
    };
    const onInstalled = () => { setInstallPrompt(null); setInstalled(true); };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  const install = async () => {
    if (!installPrompt) return;
    setInstallPrompt(null);
    setInstallError(false);
    try {
      await installPrompt.prompt();
      await installPrompt.userChoice;
    } catch (error) {
      console.error('No se pudo abrir la instalación de PetPulse.', error);
      setInstallError(true);
    }
  };

  return <div className="app-preferences" aria-label="Preferencias de la aplicación" ref={containerRef}>
    <div className="app-preferences-item">
      <button type="button" aria-expanded={openPanel === 'support'} onClick={() => toggle('support')}>Soporte</button>
      {openPanel === 'support' && <div className="app-preferences-bubble" role="dialog" aria-label="Soporte">
        Para consultas o solicitudes sobre tus datos y tu cuenta de PetPulse, escribe a <a href="mailto:stevennt4@gmail.com">stevennt4@gmail.com</a>. No envíes contraseñas ni códigos de acceso.
      </div>}
    </div>
    <button type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
      Tema: {theme === 'light' ? 'claro' : 'oscuro'}
    </button>
    {!installed && (installPrompt
      ? <button type="button" onClick={() => void install()}>Instalar PetPulse</button>
      : <div className="app-preferences-item">
          <button type="button" aria-expanded={openPanel === 'install'} onClick={() => toggle('install')}>Cómo instalar</button>
          {openPanel === 'install' && <div className="app-preferences-bubble" role="dialog" aria-label="Cómo instalar">
            En Android, abre el menú del navegador y elige «Instalar aplicación». En iPhone, usa Compartir y «Agregar a pantalla de inicio».
          </div>}
        </div>)}
    {installError && <span role="alert">No se pudo abrir la instalación. Usa el menú de tu navegador.</span>}
  </div>;
}
