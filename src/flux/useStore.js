import { useSyncExternalStore } from 'react';
import { store } from './store';

export function useStore(selector) {
    return useSyncExternalStore(store.subscribe, () => selector(store.getState()));
}