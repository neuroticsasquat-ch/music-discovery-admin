export interface AccountProfile {
  id: string;
  email: string;
  display_name: string | null;
}

export interface UpdateProfileRequest {
  display_name?: string | null;
  email?: string | null;
}

export interface NotificationPreferences {
  weekly_email_opt_in: boolean;
  weekly_email_paused: boolean;
}

export interface UpdatePreferencesRequest {
  weekly_email_opt_in?: boolean;
  weekly_email_paused?: boolean;
}

export interface SourceStatus {
  linked: boolean;
  username?: string | null;
  last_synced_at?: string | null;
}

export interface SourcesStatus {
  lastfm: SourceStatus;
  discogs: SourceStatus;
}

export interface SyncResult {
  artists_count: number;
  albums_count: number;
  synced_at: string;
}

export interface TasteProfileArtist {
  artist_mbid: string;
  artist_name: string;
  muted: boolean;
}

export interface FeedbackEntry {
  id: string;
  user_id: string;
  week: string;
  weekly_set_id: string | null;
  artist_mbid: string;
  artist_name: string;
  recommendation_type: string;
  feedback_type: string;
  scope: string | null;
  connection_type: string | null;
  scene_tags: string[] | null;
  seed_artist_mbid: string | null;
  created_at: string;
}

export interface FeedbackSubmitRequest {
  weekly_set_id: string;
  artist_mbid: string;
  feedback_type: string;
  scope?: string | null;
  connection_type?: string | null;
}

export interface RecommendationsQuery {
  seed_mbid: string;
  relationship_types?: string;
  artist_artist_relationship_types?: string;
  expansion_depth?: number;
  min_paths?: number;
  limit?: number;
  weight_path_count?: number;
  weight_genre_affinity?: number;
  weight_bridge_score?: number;
  weight_obscurity?: number;
  min_graph_results?: number;
  max_listeners?: number;
}
