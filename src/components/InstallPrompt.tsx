import { useEffect, useState } from 'react';
import { Icon } from './Icon';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const DISMISS_KEY = 'uk-theory-install-dismissed';

/** A small, dismissible "Add to home screen" banner shown when the browser allows it. */
export function InstallPrompt() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [hidden, setHidden] = useState(() => localStorage.getItem(DISMISS_KEY) === '1');

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => setDeferred(null);
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
    };
  }, []);

  if (!deferred || hidden) return null;

  const install = async () => {
    await deferred.prompt();
    await deferred.userChoice;
    setDeferred(null);
  };

  const dismiss = () => {
    localStorage.setItem(DISMISS_KEY, '1');
    setHidden(true);
  };

  return (
    <div className="fixed inset-x-3 bottom-20 z-30 mx-auto flex max-w-md items-center gap-3 rounded-2xl border border-brand-200 bg-white p-3 shadow-lg dark:border-brand-800 dark:bg-slate-900 md:bottom-4">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-brand-700 font-bold text-white">L</span>
      <div className="min-w-0 flex-1 text-sm">
        <p className="font-semibold">Install the app</p>
        <p className="text-slate-500 dark:text-slate-400">Add to your home screen for offline practice.</p>
      </div>
      <button type="button" onClick={install} className="btn-primary px-3 py-2 text-sm">
        Install
      </button>
      <button type="button" onClick={dismiss} aria-label="Dismiss" className="btn-ghost px-2 py-2">
        <Icon name="x" className="h-4 w-4" />
      </button>
    </div>
  );
}
