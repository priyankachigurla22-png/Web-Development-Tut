import { useEffect, useReducer } from "react";

function readStoredState(storageKey, fallbackState) {
  if (typeof window === "undefined") {
    return fallbackState;
  }

  const storedValue = window.localStorage.getItem(storageKey);

  if (!storedValue) {
    return fallbackState;
  }

  try {
    return JSON.parse(storedValue);
  } catch {
    // If the stored value becomes invalid, fall back to the known good seed data.
    return fallbackState;
  }
}

export default function usePersistentReducer(
  reducer,
  fallbackState,
  storageKey,
) {
  const [state, dispatch] = useReducer(reducer, fallbackState, (initialState) =>
    readStoredState(storageKey, initialState),
  );

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(storageKey, JSON.stringify(state));
  }, [state, storageKey]);

  return [state, dispatch];
}
