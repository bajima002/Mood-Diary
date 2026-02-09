import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type CreateMoodEntryRequest, type MoodSuggestionRequest, type MoodSuggestionResponse, type DashboardStatsResponse } from "@shared/routes";

// GET /api/moods
export function useMoods() {
  return useQuery({
    queryKey: [api.moods.list.path],
    queryFn: async () => {
      const res = await fetch(api.moods.list.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch moods");
      return api.moods.list.responses[200].parse(await res.json());
    },
  });
}

// POST /api/moods
export function useCreateMood() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateMoodEntryRequest) => {
      const validated = api.moods.create.input.parse(data);
      const res = await fetch(api.moods.create.path, {
        method: api.moods.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.moods.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to log mood");
      }
      return api.moods.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.moods.list.path] });
      queryClient.invalidateQueries({ queryKey: [api.moods.stats.path] });
    },
  });
}

// POST /api/moods/suggest
export function useSuggestMood() {
  return useMutation({
    mutationFn: async (data: MoodSuggestionRequest): Promise<MoodSuggestionResponse> => {
      const validated = api.moods.suggest.input.parse(data);
      const res = await fetch(api.moods.suggest.path, {
        method: api.moods.suggest.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });

      if (!res.ok) throw new Error("Failed to get suggestion");
      return api.moods.suggest.responses[200].parse(await res.json());
    },
  });
}

// GET /api/moods/stats
export function useMoodStats() {
  return useQuery({
    queryKey: [api.moods.stats.path],
    queryFn: async () => {
      const res = await fetch(api.moods.stats.path, { credentials: "include" });
      if (!res.ok) throw new Error("Failed to fetch stats");
      return api.moods.stats.responses[200].parse(await res.json());
    },
  });
}
