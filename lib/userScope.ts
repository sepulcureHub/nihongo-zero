import { useStore } from "./store";

const BASE = "nihongo-zero-v1";
export const storageKeyFor = (uid: string | null) => (uid ? `${BASE}:u:${uid}` : BASE);

export async function scopeToUser(uid: string | null) {
  useStore.persist.setOptions({ name: storageKeyFor(uid) });
  useStore.setState(useStore.getInitialState());
  await useStore.persist.rehydrate();
}