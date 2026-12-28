import { createContext } from 'react'

export const PageNumbers = createContext<Record<string, number>>({})

export const OpenPage = createContext(0)

export const folio = (leaf: number) => (leaf === 1 ? 'i' : String(leaf - 1))
