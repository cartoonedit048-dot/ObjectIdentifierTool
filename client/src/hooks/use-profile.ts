import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, type ProfileInput, type ProfileResponse } from "@shared/routes";

export function useProfile() {
  return useQuery({
    queryKey: [api.profile.get.path],
    queryFn: async () => {
      const res = await fetch(api.profile.get.path);
      if (!res.ok) {
        if (res.status === 404) return null; // Valid state if profile isn't created yet
        throw new Error("Failed to fetch profile");
      }
      return api.profile.get.responses[200].parse(await res.json());
    },
  });
}

export function useUpdateProfile() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data: ProfileInput) => {
      // Validate input before sending using the schema from routes
      const validated = api.profile.update.input.parse(data);
      
      const res = await fetch(api.profile.update.path, {
        method: api.profile.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validated),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.profile.update.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        if (res.status === 401) {
          const error = api.profile.update.responses[401].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("Failed to update profile");
      }
      
      return api.profile.update.responses[200].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.profile.get.path] });
    },
  });
}
