type SessionListener = () => void;

const listeners = new Set<SessionListener>();

export const sessionEvents = {
  subscribe(listener: SessionListener): () => void {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },

  notifyChanged(): void {
    listeners.forEach((listener) => listener());
  },
};
