/**
 * API Types
 *
 * This file contains TypeScript interfaces for API data structures.
 * These will be candidates for DRY optimization with OpenAPI schema generation.
 */

export interface AuthResponse {
  message: string;
  user?: UserType;
}

export interface UserType {
  id: string;
  handle: string;
  email: string;
  first_name: string;
  last_name: string;
  avatar_url?: string;
  is_public: boolean;
  created_at: string;
  updated_at: string;
}
