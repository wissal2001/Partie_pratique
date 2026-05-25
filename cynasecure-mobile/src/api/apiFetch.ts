// src/api/apiFetch.ts - Wrapper HTTP avec gestion des sessions Symfony

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Cookies from '@react-native-cookies/cookies';

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000/api';

interface ApiResponse<T = any> {
  data?: T;
  error?: string;
  status: number;
}

interface ApiError {
  message: string;
  status: number;
}

class ApiFetch {
  private baseUrl: string;

  constructor() {
    this.baseUrl = API_URL;
  }

  /**
   * Effectue une requête HTTP générique
   */
  async request<T = any>(
    endpoint: string,
    options: RequestInit & { body?: any } = {},
  ): Promise<ApiResponse<T>> {
    try {
      const url = `${this.baseUrl}${endpoint}`;
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
        ...options.headers,
      };

      // Récupérer les cookies de session stockés
      const cookies = await this.getCookies();
      if (cookies) {
        headers.Cookie = cookies;
      }

      const body = options.body ? JSON.stringify(options.body) : undefined;

      const response = await fetch(url, {
        ...options,
        headers,
        body,
        credentials: 'include', // Important pour les cookies
      });

      // Sauvegarder les nouveaux cookies retournés
      if (response.headers.get('set-cookie')) {
        await this.saveCookies(response);
      }

      const data = await response.json().catch(() => ({}));

      return {
        data,
        status: response.status,
        error: !response.ok ? data.message || 'Request failed' : undefined,
      };
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      return {
        status: 0,
        error: message,
      };
    }
  }

  /**
   * GET - Récupérer les données
   */
  async get<T = any>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'GET' });
  }

  /**
   * POST - Envoyer des données
   */
  async post<T = any>(endpoint: string, body?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'POST',
      body,
    });
  }

  /**
   * PUT - Mettre à jour les données
   */
  async put<T = any>(endpoint: string, body?: any): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, {
      method: 'PUT',
      body,
    });
  }

  /**
   * DELETE - Supprimer les données
   */
  async delete<T = any>(endpoint: string): Promise<ApiResponse<T>> {
    return this.request<T>(endpoint, { method: 'DELETE' });
  }

  /**
   * Récupérer les cookies stockés
   */
  private async getCookies(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem('session_cookies');
    } catch (error) {
      console.error('Error getting cookies:', error);
      return null;
    }
  }

  /**
   * Sauvegarder les cookies de réponse
   */
  private async saveCookies(response: Response): Promise<void> {
    try {
      const setCookieHeader = response.headers.get('set-cookie');
      if (setCookieHeader) {
        await AsyncStorage.setItem('session_cookies', setCookieHeader);
      }
    } catch (error) {
      console.error('Error saving cookies:', error);
    }
  }

  /**
   * Clearer les cookies (logout)
   */
  async clearCookies(): Promise<void> {
    try {
      await AsyncStorage.removeItem('session_cookies');
    } catch (error) {
      console.error('Error clearing cookies:', error);
    }
  }
}

// Export singleton
export const apiFetch = new ApiFetch();

/**
 * Hook pour utiliser l'API dans React
 * Exemple : const { data, error, loading } = await useApi('/services');
 */
export async function useApi<T = any>(endpoint: string): Promise<{
  data: T | null;
  error: string | null;
  status: number;
}> {
  const result = await apiFetch.get<T>(endpoint);
  return {
    data: result.data || null,
    error: result.error || null,
    status: result.status,
  };
}
