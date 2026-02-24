import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2, Save } from "lucide-react";
import { useUpdateProfile } from "@/hooks/use-profile";
import { useToast } from "@/hooks/use-toast";
import type { ProfileResponse } from "@shared/routes";

// Define a local form schema that matches the partial backend requirement
// but adds UI-specific validations (e.g., URL formatting)
const formSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  bio: z.string().min(10, "Bio should be descriptive (min 10 characters)"),
  githubUrl: z.string().url("Must be a valid URL").or(z.literal("")).optional(),
  linkedinUrl: z.string().url("Must be a valid URL").or(z.literal("")).optional(),
});

type FormData = z.infer<typeof formSchema>;

export function ProfileForm({ profile }: { profile: ProfileResponse | null }) {
  const { toast } = useToast();
  const updateProfile = useUpdateProfile();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      bio: "",
      githubUrl: "",
      linkedinUrl: "",
    },
  });

  // Reset form when profile data loads
  useEffect(() => {
    if (profile) {
      reset({
        name: profile.name || "",
        bio: profile.bio || "",
        githubUrl: profile.githubUrl || "",
        linkedinUrl: profile.linkedinUrl || "",
      });
    }
  }, [profile, reset]);

  const onSubmit = (data: FormData) => {
    // Clean empty strings to undefined for the backend
    const cleanedData = {
      ...data,
      githubUrl: data.githubUrl || undefined,
      linkedinUrl: data.linkedinUrl || undefined,
    };

    updateProfile.mutate(cleanedData, {
      onSuccess: () => {
        toast({
          title: "Profile updated",
          description: "Your changes have been saved successfully.",
        });
      },
      onError: (err) => {
        toast({
          title: "Error",
          description: err.message,
          variant: "destructive",
        });
      },
    });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-1.5 text-foreground/80">
            Full Name
          </label>
          <input
            id="name"
            {...register("name")}
            className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200 placeholder:text-muted-foreground/50"
            placeholder="Jane Doe"
          />
          {errors.name && (
            <p className="text-destructive text-sm mt-1.5">{errors.name.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="bio" className="block text-sm font-medium mb-1.5 text-foreground/80">
            Biography
          </label>
          <textarea
            id="bio"
            {...register("bio")}
            rows={5}
            className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200 placeholder:text-muted-foreground/50 resize-y"
            placeholder="Tell the world about yourself..."
          />
          {errors.bio && (
            <p className="text-destructive text-sm mt-1.5">{errors.bio.message}</p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="githubUrl" className="block text-sm font-medium mb-1.5 text-foreground/80">
              GitHub URL
            </label>
            <input
              id="githubUrl"
              {...register("githubUrl")}
              className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200 placeholder:text-muted-foreground/50"
              placeholder="https://github.com/username"
            />
            {errors.githubUrl && (
              <p className="text-destructive text-sm mt-1.5">{errors.githubUrl.message}</p>
            )}
          </div>

          <div>
            <label htmlFor="linkedinUrl" className="block text-sm font-medium mb-1.5 text-foreground/80">
              LinkedIn URL
            </label>
            <input
              id="linkedinUrl"
              {...register("linkedinUrl")}
              className="w-full px-4 py-3 rounded-xl bg-background border-2 border-border focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all duration-200 placeholder:text-muted-foreground/50"
              placeholder="https://linkedin.com/in/username"
            />
            {errors.linkedinUrl && (
              <p className="text-destructive text-sm mt-1.5">{errors.linkedinUrl.message}</p>
            )}
          </div>
        </div>
      </div>

      <div className="pt-4 flex justify-end">
        <button
          type="submit"
          disabled={updateProfile.isPending || !isDirty}
          className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 active:translate-y-0 active:shadow-md disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none transition-all duration-200 ease-out"
        >
          {updateProfile.isPending ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Saving...
            </>
          ) : (
            <>
              <Save className="w-5 h-5" />
              Save Changes
            </>
          )}
        </button>
      </div>
    </form>
  );
}
