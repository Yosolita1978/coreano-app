// Guarda el progreso en este navegador, con una entrada por letra o frase.
{
  const PREFIX = 'coreano:';
  let show, fail;
  const code = e => ({ code: e.name });
  function send() {
    try {
      const keys = Object.keys(localStorage).filter(k => k.startsWith(PREFIX));
      const docs = keys.map(k => ({ id: k.slice(PREFIX.length), data: () => JSON.parse(localStorage.getItem(k)) }));
      show({ metadata: { fromCache: false }, docs });
    } catch (e) { fail(code(e)); }
  }
  const progress = {
    onSnapshot(onData, onError) { show = onData; fail = onError; send(); },
    doc: id => ({
      async set(state) {
        try { localStorage.setItem(PREFIX + id, JSON.stringify(state)); } catch (e) { throw code(e); }
        send();
      }
    })
  };
  // Si la app está abierta en dos pestañas, las dos ven lo mismo.
  addEventListener('storage', () => show && send());
  window.claude = { use: async name => name === 'db' ? { collection: () => progress } : { id: async () => 'local' } };
}
