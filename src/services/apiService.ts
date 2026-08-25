import { MediaItem, MatchItem, PaginatedResult, StreamSource, CategoryItem, Season, Episode } from '../types';

class ApiService {
  private baseUrl = '/api';

  // General request helper with timeout and abort
  private async request<T>(endpoint: string, options: RequestInit = {}, timeoutMs = 10000): Promise<T> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          ...(options.headers || {}),
        },
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data as T;
    } catch (error: any) {
      clearTimeout(timeoutId);
      if (error.name === 'AbortError') {
        throw new Error('انتهت مهلة الاتصال بالخادم، يرجى المحاولة مرة أخرى.');
      }
      throw error;
    }
  }

  // 1. Categories
  async getCategories(): Promise<CategoryItem[]> {
    try {
      const res = await this.request<any>('/categories');
      return res.categories || [];
    } catch (e) {
      console.warn('Failed to fetch categories', e);
      return [];
    }
  }

  // 2. Movies Service
  async getMovies(page = 1, category = '', sort = 'latest'): Promise<PaginatedResult<MediaItem>> {
    const params = new URLSearchParams();
    if (page) params.append('page', page.toString());
    if (category && category !== 'الكل') params.append('category', category);
    if (sort) params.append('sort', sort);

    const res = await this.request<any>(`/movies?${params.toString()}`);
    return {
      page: res.current_page || page,
      totalPages: res.total_pages || 1,
      totalResults: res.count || res.movies?.length || 0,
      hasNextPage: (res.current_page || page) < (res.total_pages || 1),
      data: res.movies || [],
      source: res.source,
    };
  }

  // 3. Series Service
  async getSeries(page = 1, category = '', sort = 'latest'): Promise<PaginatedResult<MediaItem>> {
    const params = new URLSearchParams();
    if (page) params.append('page', page.toString());
    if (category && category !== 'الكل') params.append('category', category);
    if (sort) params.append('sort', sort);

    const res = await this.request<any>(`/series?${params.toString()}`);
    return {
      page: res.current_page || page,
      totalPages: res.total_pages || 1,
      totalResults: res.count || res.series?.length || 0,
      hasNextPage: (res.current_page || page) < (res.total_pages || 1),
      data: res.series || [],
      source: res.source,
    };
  }

  // 4. Search Service
  async search(query: string, page = 1): Promise<{ results: MediaItem[]; count: number; totalPages: number }> {
    if (!query.trim()) return { results: [], count: 0, totalPages: 0 };
    const params = new URLSearchParams({ q: query, page: page.toString() });
    const res = await this.request<any>(`/search?${params.toString()}`);
    return {
      results: res.results || [],
      count: res.count || res.results?.length || 0,
      totalPages: res.total_pages || 1,
    };
  }

  // 5. Details Service
  async getDetails(id?: string, series_slug?: string, season_slug?: string): Promise<MediaItem> {
    const params = new URLSearchParams();
    if (id) params.append('id', id);
    if (series_slug) params.append('series_slug', series_slug);
    if (season_slug) params.append('season_slug', season_slug);

    const res = await this.request<any>(`/details?${params.toString()}`);
    return res.item || res.data || res;
  }

  // 6. Direct Stream URL Service
  async getStream(realid: string): Promise<{ url: string; type: 'hls' | 'mp4' | 'iframe'; streams: StreamSource[] }> {
    const res = await this.request<any>(`/stream?realid=${encodeURIComponent(realid)}`);
    return {
      url: res.url,
      type: res.type || 'hls',
      streams: res.streams || [
        {
          quality: 'سيرفر وي سيما الفائق',
          url: res.url,
          serverName: 'سيرفر WeCima المباشر',
          type: res.type || 'hls',
          isDefault: true,
        }
      ]
    };
  }

  // 7. Seasons for Series
  async getSeasons(series_slug: string): Promise<any[]> {
    const res = await this.request<any>(`/seasons?series_slug=${encodeURIComponent(series_slug)}`);
    return res.seasons || [];
  }

  // 8. Episodes for Season
  async getEpisodes(season_slug: string, page = 1, per_page = 100): Promise<Episode[]> {
    const res = await this.request<any>(`/episodes?season_slug=${encodeURIComponent(season_slug)}&page=${page}&per_page=${per_page}`);
    return res.episodes || [];
  }

  // 9. Matches / Events Service
  async getEvents(): Promise<MatchItem[]> {
    const res = await this.request<any>('/events');
    return res.data || [];
  }

  // 10. Match Detail & Streams Service
  async getEventStreams(matchId: string | number): Promise<StreamSource[]> {
    const res = await this.request<any>(`/events/${matchId}`);
    return res.streams || [];
  }
}

export const apiService = new ApiService();
