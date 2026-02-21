export const QUERY_KEYS = {
  auth: {
    profile: ['auth', 'profile'] as const,
  },
  recipes: {
    all: ['recipes'] as const,
    list: (filters?: Record<string, unknown>) => ['recipes', 'list', filters] as const,
    detail: (id: string) => ['recipes', 'detail', id] as const,
  },
  scan: {
    history: ['scan', 'history'] as const,
    result: (id: string) => ['scan', 'result', id] as const,
  },
  pantry: {
    items: ['pantry', 'items'] as const,
    item: (id: string) => ['pantry', 'item', id] as const,
  },
  profile: {
    userProfile: ['profile', 'userProfile'] as const,
    subscription: ['profile', 'subscription'] as const,
  },
} as const;
