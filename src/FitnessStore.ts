// Node/Express + TypeScript fitness API (build variant 2)

export interface Fitness {
  id: number
  name: string
  category?: string
}

const items: Fitness[] = []
let seq = 0

export function all(): Fitness[] {
  return items
}

export function add(name: string): Fitness {
  const item: Fitness = { id: ++seq, name }
  items.push(item)
  return item
}
