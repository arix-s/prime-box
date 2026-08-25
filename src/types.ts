export type MediaType = 'movie' | 'series' | 'match';

export interface StreamSource {
  quality: string;
  url: string;
  serverName?: string;
  type?: 'hls' | 'mp4' | 'iframe';
  isDefault?: boolean;
}

export interface DownloadLink {
  quality?: string;
  url: string;
  server?: string;
  size?: string;
}

export interface CategoryItem {
  name: string;
  slug: string;
}

export interface Episode {
  id: string | number;
  realid?: string;
  episodeNumber: number;
  title: string;
  duration?: string;
  thumbnail?: string;
  overview?: string;
  url?: string;
  series_slug?: string;
  season_slug?: string;
  streams?: StreamSource[];
}

export interface Season {
  seasonNumber: number;
  title: string;
  slug?: string;
  episodesCount: number;
  episodes: Episode[];
}

export interface MediaItem {
  id: string;
  realid?: string;
  title: string;
  originalTitle?: string;
  poster: string;
  backdrop: string;
  overview: string;
  rating: number;
  year: number | string;
  quality?: string;
  genres: string[];
  type: MediaType;
  url?: string;
  series_slug?: string;
  season_slug?: string;
  duration?: string;
  country?: string;
  director?: string;
  cast?: string[];
  seasons?: Season[];
  streams?: StreamSource[];
  downloadLinks?: DownloadLink[] | any[];
  viewsCount?: number;
  featured?: boolean;
}

export interface Team {
  id?: number | string;
  name: string;
  logo: string;
  score?: number;
}

export type MatchStatus = 'not_started' | 'live' | 'finished' | 'delayed';

export interface MatchItem {
  id: string | number;
  champions: string;
  channel: string;
  commentary: string;
  startTime: number; // unix timestamp in seconds or ms
  endTime?: number;
  team1: Team;
  team2: Team;
  status: MatchStatus;
  statusText?: string;
  badgeText?: string;
  streams?: StreamSource[];
  matchDateFormatted?: string;
  matchTimeFormatted?: string;
  scoreDisplay?: string;
}

export interface PaginatedResult<T> {
  page: number;
  totalPages: number;
  totalResults: number;
  hasNextPage: boolean;
  data: T[];
  source?: string;
  mode?: string;
}

export interface ApiDebugLog {
  id: string;
  endpoint: string;
  targetUrl: string;
  method: string;
  status: number;
  responseTimeMs: number;
  timestamp: string;
  resultsCount: number;
  error?: string;
  sampleData?: any;
  headers?: Record<string, string>;
}

export interface FilterOptions {
  genre?: string;
  category?: string;
  year?: string;
  sort?: 'latest' | 'rating' | 'popular' | 'year';
  query?: string;
  page?: number;
}

export interface WatchHistoryItem {
  mediaId: string;
  type: MediaType;
  title: string;
  poster: string;
  backdrop?: string;
  seasonNumber?: number;
  episodeNumber?: number;
  progressSeconds: number;
  durationSeconds: number;
  lastWatchedAt: number;
}

