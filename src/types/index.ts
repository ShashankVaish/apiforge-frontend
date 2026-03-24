export type Method = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
export type Complexity = 'low' | 'mid' | 'high'
export type CreditTier = 'free' | 'dev' | 'pro' | 'scale'
export type TabKey = 'params' | 'headers' | 'body' | 'auth'

export interface User {
  id: string
  name: string
  email: string
  creditTier: CreditTier
  credits: number
}

export interface Collection {
  id: string
  name: string
  description?: string
  requestCount: number
  createdAt: string
}

export interface ApiRequest {
  id: string
  collectionId: string
  name: string
  method: Method
  url: string
  headers: Record<string, string>
  body: string
}

export interface RequestHistory {
  id: string
  requestName: string
  method: Method
  url: string
  responseStatus: number
  latencyMs: number
  modelUsed: string
  complexity: Complexity
  creditsDeducted: number
  createdAt: string
}

export interface ExecuteResponse {
  success: boolean
  data: string
  meta: {
    model: string
    provider: string
    complexity: Complexity
    creditCost: number
    latencyMs: number
    status: number
  }
}

export interface CreditTransaction {
  id: string
  amount: number
  reason: string
  modelUsed?: string
  complexity?: Complexity
  createdAt: string
}