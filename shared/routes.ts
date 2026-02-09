import { z } from 'zod';
import { insertMoodEntrySchema, insertFeedbackSchema, moodEntries, feedback } from './schema';

// ============================================
// SHARED ERROR SCHEMAS
// ============================================
export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
  unauthorized: z.object({
    message: z.string(),
  }),
};

// ============================================
// API CONTRACT
// ============================================
export const api = {
  moods: {
    list: {
      method: 'GET' as const,
      path: '/api/moods' as const,
      responses: {
        200: z.array(z.custom<typeof moodEntries.$inferSelect>()),
        401: errorSchemas.unauthorized,
      },
    },
    create: {
      method: 'POST' as const,
      path: '/api/moods' as const,
      input: insertMoodEntrySchema,
      responses: {
        201: z.custom<typeof moodEntries.$inferSelect>(),
        400: errorSchemas.validation,
        401: errorSchemas.unauthorized,
      },
    },
    suggest: {
      method: 'POST' as const,
      path: '/api/moods/suggest' as const,
      input: z.object({
        mood: z.string(),
        note: z.string().optional(),
      }),
      responses: {
        200: z.object({
          suggestion: z.string(),
          recommendedAction: z.string(),
          themeColor: z.string(),
        }),
        401: errorSchemas.unauthorized,
        500: errorSchemas.internal,
      },
    },
    stats: {
      method: 'GET' as const,
      path: '/api/moods/stats' as const,
      responses: {
        200: z.object({
          totalEntries: z.number(),
          moodCounts: z.record(z.number()),
          recentMoods: z.array(z.custom<typeof moodEntries.$inferSelect>()),
        }),
        401: errorSchemas.unauthorized,
      },
    },
  },
  feedback: {
    create: {
      method: 'POST' as const,
      path: '/api/feedback' as const,
      input: insertFeedbackSchema,
      responses: {
        201: z.custom<typeof feedback.$inferSelect>(),
        400: errorSchemas.validation,
      },
    },
  },
};

// ============================================
// REQUIRED: buildUrl helper
// ============================================
export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
