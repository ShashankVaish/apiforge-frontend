import { create } from 'zustand'
import { User, Collection, ApiRequest } from '../types'

interface AppState {
  user: User | null
  token: string | null
  collections: Collection[]
  activeCollection: Collection | null
  activeRequest: ApiRequest | null
  sidebarOpen: boolean

  setUser: (user: User | null) => void
  setToken: (token: string | null) => void
  setCollections: (c: Collection[]) => void
  setActiveCollection: (c: Collection | null) => void
  setActiveRequest: (r: ApiRequest | null) => void
  setSidebarOpen: (v: boolean) => void
  logout: () => void
}

export const useStore = create<AppState>((set) => ({
  user: null,
  token: localStorage.getItem('af_token'),
  collections: [],
  activeCollection: null,
  activeRequest: null,
  sidebarOpen: true,

  setUser: (user) => set({ user }),
  setToken: (token) => {
    if (token) localStorage.setItem('af_token', token)
    else localStorage.removeItem('af_token')
    set({ token })
  },
  setCollections: (collections) => set({ collections }),
  setActiveCollection: (activeCollection) => set({ activeCollection }),
  setActiveRequest: (activeRequest) => set({ activeRequest }),
  setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
  logout: () => {
    localStorage.removeItem('af_token')
    set({ user: null, token: null, collections: [], activeCollection: null, activeRequest: null })
  },
}))