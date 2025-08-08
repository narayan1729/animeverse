import { JikanResponse, Anime } from '../types/anime';

const BASE_URL = 'https://api.jikan.moe/v4';

export class AnimeService {
  private static async fetchWithDelay(url: string, delay = 1000): Promise<Response> {
    // Add delay to respect Jikan API rate limits
    await new Promise(resolve => setTimeout(resolve, delay));
    return fetch(url);
  }

  static async getTopAnime(limit = 10): Promise<Anime[]> {
    try {
      const response = await this.fetchWithDelay(`${BASE_URL}/top/anime?limit=${limit}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data: JikanResponse = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error fetching top anime:', error);
      throw error;
    }
  }

  static async getAnimeById(id: number): Promise<Anime> {
    try {
      const response = await this.fetchWithDelay(`${BASE_URL}/anime/${id}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error fetching anime by ID:', error);
      throw error;
    }
  }

  static async searchAnime(query: string, limit = 10): Promise<Anime[]> {
    try {
      const response = await this.fetchWithDelay(`${BASE_URL}/anime?q=${encodeURIComponent(query)}&limit=${limit}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data: JikanResponse = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error searching anime:', error);
      throw error;
    }
  }

  static async getAnimeByGenre(genreId: number, limit = 10): Promise<Anime[]> {
    try {
      const response = await this.fetchWithDelay(`${BASE_URL}/anime?genres=${genreId}&limit=${limit}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data: JikanResponse = await response.json();
      return data.data;
    } catch (error) {
      console.error('Error fetching anime by genre:', error);
      throw error;
    }
  }
}