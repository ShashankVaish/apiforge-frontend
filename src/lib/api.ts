import { Collection, ApiRequest, RequestHistory, CreditTransaction, User } from '../types'

// Mock delay
const delay = (ms = 600) => new Promise(r => setTimeout(r, ms))

export const mockUser: User = {
  id: '1',
  name: 'Shashank Vaish',
  email: 'vaishshashank3@gmail.com',
  creditTier: 'pro',
  credits: 18432,
}

export const mockCollections: Collection[] = [
  { id: '1', name: 'Auth APIs',        description: 'Login, register, JWT',   requestCount: 4,  createdAt: '2025-03-20' },
  { id: '2', name: 'User Management',  description: 'CRUD user operations',   requestCount: 6,  createdAt: '2025-03-21' },
  { id: '3', name: 'Payment APIs',     description: 'Stripe integration',     requestCount: 3,  createdAt: '2025-03-22' },
  { id: '4', name: 'AI Completions',   description: 'LLM routing tests',      requestCount: 8,  createdAt: '2025-03-23' },
]

export const mockRequests: ApiRequest[] = [
  { id: 'r1', collectionId: '1', name: 'POST Register',      method: 'POST',   url: 'https://api.example.com/auth/register',  headers: { 'Content-Type': 'application/json' }, body: '{"name":"Shashank","email":"test@test.com","password":"secret123"}' },
  { id: 'r2', collectionId: '1', name: 'POST Login',         method: 'POST',   url: 'https://api.example.com/auth/login',     headers: { 'Content-Type': 'application/json' }, body: '{"email":"test@test.com","password":"secret123"}' },
  { id: 'r3', collectionId: '1', name: 'GET Me',             method: 'GET',    url: 'https://api.example.com/auth/me',        headers: { Authorization: 'Bearer {{token}}' },   body: '' },
  { id: 'r4', collectionId: '1', name: 'DELETE Logout',      method: 'DELETE', url: 'https://api.example.com/auth/logout',    headers: { Authorization: 'Bearer {{token}}' },   body: '' },
  { id: 'r5', collectionId: '4', name: 'Chat Completion',    method: 'POST',   url: 'https://api.openai.com/v1/chat/completions', headers: { 'Content-Type': 'application/json' }, body: '{"model":"gpt-4o","messages":[{"role":"user","content":"Explain NestJS architecture"}]}' },
  { id: 'r6', collectionId: '4', name: 'Simple Query',       method: 'POST',   url: 'https://api.openai.com/v1/chat/completions', headers: { 'Content-Type': 'application/json' }, body: '{"model":"gpt-4o","messages":[{"role":"user","content":"What is Node.js?"}]}' },
]

export const mockHistory: RequestHistory[] = [
  { id: 'h1', requestName: 'Chat Completion',  method: 'POST', url: 'https://api.openai.com/v1/chat/completions', responseStatus: 200, latencyMs: 843,  modelUsed: 'claude-3-5-sonnet', complexity: 'high', creditsDeducted: 3.0, createdAt: '2025-03-24T10:22:00' },
  { id: 'h2', requestName: 'POST Login',        method: 'POST', url: 'https://api.example.com/auth/login',        responseStatus: 200, latencyMs: 234,  modelUsed: 'gemini-1.5-flash', complexity: 'low',  creditsDeducted: 0.5, createdAt: '2025-03-24T10:18:00' },
  { id: 'h3', requestName: 'GET Me',            method: 'GET',  url: 'https://api.example.com/auth/me',           responseStatus: 401, latencyMs: 112,  modelUsed: 'gemini-1.5-flash', complexity: 'low',  creditsDeducted: 0.5, createdAt: '2025-03-24T10:14:00' },
  { id: 'h4', requestName: 'Simple Query',      method: 'POST', url: 'https://api.openai.com/v1/chat/completions', responseStatus: 200, latencyMs: 412,  modelUsed: 'gpt-4o-mini',      complexity: 'mid',  creditsDeducted: 1.0, createdAt: '2025-03-24T10:10:00' },
  { id: 'h5', requestName: 'POST Register',     method: 'POST', url: 'https://api.example.com/auth/register',     responseStatus: 201, latencyMs: 389,  modelUsed: 'gemini-1.5-flash', complexity: 'low',  creditsDeducted: 0.5, createdAt: '2025-03-24T09:55:00' },
]

export const mockTransactions: CreditTransaction[] = [
  { id: 't1', amount: -3.0, reason: 'api_request', modelUsed: 'claude-3-5-sonnet', complexity: 'high',  createdAt: '2025-03-24T10:22:00' },
  { id: 't2', amount: -0.5, reason: 'api_request', modelUsed: 'gemini-1.5-flash',  complexity: 'low',   createdAt: '2025-03-24T10:18:00' },
  { id: 't3', amount: 5000, reason: 'topup',                                                             createdAt: '2025-03-23T08:00:00' },
  { id: 't4', amount: -1.0, reason: 'api_request', modelUsed: 'gpt-4o-mini',       complexity: 'mid',   createdAt: '2025-03-22T15:30:00' },
  { id: 't5', amount: 500,  reason: 'signup_bonus',                                                      createdAt: '2025-03-20T09:00:00' },
]

// Simulated execute — returns mock AI response with routing meta
export async function executeRequest(req: ApiRequest, creditTier: string) {
  await delay(1200)
  const isComplex = req.body.length > 200 || /explain|analyse|compare|design/i.test(req.body)
  const isSimple  = req.body.length < 80  || req.method === 'GET'
  const complexity = isComplex ? 'high' : isSimple ? 'low' : 'mid'

  const modelMap: Record<string, Record<string, string>> = {
    free:  { low: 'gemini-1.5-flash', mid: 'gemini-1.5-flash',        high: 'gemini-1.5-flash' },
    dev:   { low: 'gemini-1.5-flash', mid: 'gpt-4o-mini',             high: 'gpt-4o' },
    pro:   { low: 'gemini-1.5-flash', mid: 'claude-3-5-haiku',        high: 'claude-3-5-sonnet' },
    scale: { low: 'gemini-1.5-flash', mid: 'gpt-4o-mini',             high: 'claude-3-5-sonnet' },
  }
  const costMap: Record<string, number> = { low: 0.5, mid: 1.0, high: 3.0 }
  const model = modelMap[creditTier]?.[complexity] ?? 'gemini-1.5-flash'

  return {
    success: true,
    data: JSON.stringify({
      id: 'chatcmpl-mock123',
      object: 'chat.completion',
      model,
      choices: [{
        message: {
          role: 'assistant',
          content: `This is a mock response from ${model}. In production, this would be the actual API response routed through the APIforge Portkey gateway based on your ${creditTier} tier and ${complexity} complexity score.`
        },
        finish_reason: 'stop'
      }],
      usage: { prompt_tokens: 42, completion_tokens: 68, total_tokens: 110 }
    }, null, 2),
    meta: {
      model,
      provider: model.includes('claude') ? 'anthropic' : model.includes('gemini') ? 'google' : 'openai',
      complexity,
      creditCost: costMap[complexity],
      latencyMs: Math.floor(Math.random() * 800) + 300,
      status: 200,
    }
  }
}

export async function login(email: string, _password: string) {
  await delay(800)
  if (email) return { token: 'mock_jwt_token_abc123', user: mockUser }
  throw new Error('Invalid credentials')
}

export async function fetchCollections(): Promise<Collection[]> {
  await delay(400)
  return mockCollections
}

export async function fetchRequests(collectionId: string): Promise<ApiRequest[]> {
  await delay(300)
  return mockRequests.filter(r => r.collectionId === collectionId)
}