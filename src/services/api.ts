import { User, Application, Reward, RedemptionRequest, PointProject, WishlistItem, HistoryItem } from '../types';

const API_BASE = '/api';

export const api = {
  // Auth
  login: async (username: string, password: string): Promise<User> => {
    const res = await fetch(`${API_BASE}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    if (!res.ok) throw new Error((await res.json()).error);
    return res.json();
  },
  
  register: async (username: string, password: string): Promise<User> => {
    const res = await fetch(`${API_BASE}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });
    if (!res.ok) throw new Error((await res.json()).error);
    return res.json();
  },

  getUser: async (userId: number): Promise<User> => {
    const res = await fetch(`${API_BASE}/user/${userId}`);
    return res.json();
  },

  // Pairing
  createPair: async (userId: number): Promise<{ pairId: string }> => {
    const res = await fetch(`${API_BASE}/pair/create`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId }),
    });
    return res.json();
  },

  joinPair: async (userId: number, pairId: string): Promise<{ success: boolean }> => {
    const res = await fetch(`${API_BASE}/pair/join`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId, pairId }),
    });
    if (!res.ok) throw new Error((await res.json()).error);
    return res.json();
  },

  // Applications
  getApplications: async (userId: number): Promise<Application[]> => {
    const res = await fetch(`${API_BASE}/applications/${userId}`);
    return res.json();
  },

  respondApplication: async (id: number, status: 'approved' | 'rejected', points?: number): Promise<{ success: boolean }> => {
    const res = await fetch(`${API_BASE}/applications/${id}/respond`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status, points }),
    });
    return res.json();
  },

  // Redemptions
  getRedemptionRequests: async (userId: number): Promise<RedemptionRequest[]> => {
    const res = await fetch(`${API_BASE}/redemptions/pending/${userId}`);
    return res.json();
  },

  getMyPendingRedemptions: async (userId: number): Promise<number[]> => {
    const res = await fetch(`${API_BASE}/redemptions/my-pending/${userId}`);
    return res.json();
  },

  respondRedemption: async (id: number, status: 'approved' | 'rejected'): Promise<{ success: boolean }> => {
    const res = await fetch(`${API_BASE}/redemptions/${id}/respond`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    });
    return res.json();
  },

  // Rewards
  getRewards: async (pairId: string): Promise<Reward[]> => {
    const res = await fetch(`${API_BASE}/rewards/${pairId}`);
    return res.json();
  },

  // Projects
  getProjects: async (pairId: string): Promise<PointProject[]> => {
    const res = await fetch(`${API_BASE}/point-projects/${pairId}`);
    return res.json();
  },

  // Wishlist
  getWishlist: async (pairId: string): Promise<WishlistItem[]> => {
    const res = await fetch(`${API_BASE}/wishlist/${pairId}`);
    return res.json();
  },

  // History
  getHistory: async (userId: number): Promise<HistoryItem[]> => {
    const res = await fetch(`${API_BASE}/history/${userId}`);
    return res.json();
  }
};
