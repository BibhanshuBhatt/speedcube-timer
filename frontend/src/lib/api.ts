import { Solve, Session, Stats, PageResponse } from '@/types';
import { API_BASE_URL } from './constants';

class ApiClient {
  private baseUrl: string;
  constructor(baseUrl: string) { this.baseUrl = baseUrl; }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const config: RequestInit = {
      headers: { 'Content-Type': 'application/json', ...options.headers },
      ...options,
    };
    const response = await fetch(url, config);
    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'An unexpected error occurred' }));
      throw new Error(error.message || `HTTP ${response.status}`);
    }
    if (response.status === 204) return undefined as T;
    return response.json();
  }

  async createSolve(solve: Omit<Solve, 'id'>): Promise<Solve> {
    return this.request<Solve>('/solves', { method: 'POST', body: JSON.stringify(solve) });
  }
  async getSolves(sessionId?: string, page = 0, size = 50): Promise<PageResponse<Solve>> {
    const params = new URLSearchParams({ page: String(page), size: String(size) });
    if (sessionId) params.set('sessionId', sessionId);
    return this.request<PageResponse<Solve>>(`/solves?${params}`);
  }
  async getSolve(id: string): Promise<Solve> { return this.request<Solve>(`/solves/${id}`); }
  async updateSolve(id: string, updates: Partial<Solve>): Promise<Solve> {
    return this.request<Solve>(`/solves/${id}`, { method: 'PUT', body: JSON.stringify(updates) });
  }
  async deleteSolve(id: string): Promise<void> {
    return this.request<void>(`/solves/${id}`, { method: 'DELETE' });
  }
  async getStats(sessionId: string): Promise<Stats> {
    return this.request<Stats>(`/solves/stats?sessionId=${sessionId}`);
  }
  async createSession(session: Omit<Session, 'id' | 'solveCount'>): Promise<Session> {
    return this.request<Session>('/sessions', { method: 'POST', body: JSON.stringify(session) });
  }
  async getSessions(): Promise<Session[]> { return this.request<Session[]>('/sessions'); }
  async updateSession(id: string, updates: Partial<Session>): Promise<Session> {
    return this.request<Session>(`/sessions/${id}`, { method: 'PUT', body: JSON.stringify(updates) });
  }
  async deleteSession(id: string): Promise<void> {
    return this.request<void>(`/sessions/${id}`, { method: 'DELETE' });
  }
}

export const api = new ApiClient(API_BASE_URL);
