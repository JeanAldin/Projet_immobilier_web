import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** false pendant le rendu serveur et l'hydratation, true ensuite (les graphiques ont besoin de mesurer leur conteneur). */
export function useMounted() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}