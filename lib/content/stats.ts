export type Stat = {
  id: string;
};

export const STATS: readonly Stat[] = [];

export function statValueKey(id: Stat["id"]): string {
  return `home.stats.items.${id}.value`;
}

export function statLabelKey(id: Stat["id"]): string {
  return `home.stats.items.${id}.label`;
}
