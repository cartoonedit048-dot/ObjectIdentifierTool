import { useAuth } from "@/hooks/use-auth";
import { useProfile } from "@/hooks/use-profile";
import { ProfileForm } from "@/components/ProfileForm";
import { Loader2, LogOut, ShieldAlert, User, ArrowLeft } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Admin() {
  const { user, isLoading: authLoading, isAuthenticated, logout, isLoggingOut } = useAuth();
  const { data: profile, isLoading: profileLoading } = useProfile();

  if (authLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
        <p className="mt-4 text-muted-foreground animate-pulse">Verifying access...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background bg-grid-pattern flex flex-col items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full glass p-8 rounded-[2rem] text-center shadow-2xl shadow-primary/10"
        >
          <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldAlert className="w-8 h-8 text-destructive" />
          </div>
          <h1 className="text-3xl font-display font-bold text-foreground mb-3">Admin Access</h1>
          <p className="text-muted-foreground mb-8">
            You need to be authenticated to access the dashboard and modify the portfolio content.
          </p>
          <a 
            href="/api/login"
            className="flex items-center justify-center w-full px-6 py-4 rounded-xl font-semibold bg-foreground text-background hover:bg-foreground/90 transition-all hover:scale-[1.02] active:scale-95 shadow-lg"
          >
            Continue to Login
          </a>
          
          <div className="mt-6 pt-6 border-t border-border">
            <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center justify-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Return to public profile
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 glass border-b border-border/50 px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-semibold text-foreground leading-none">Dashboard</h2>
              <p className="text-xs text-muted-foreground mt-1">Logged in as {user?.email || 'Admin'}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Link 
              href="/" 
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden sm:block mr-4"
            >
              View Public Site
            </Link>
            <button
              onClick={() => logout()}
              disabled={isLoggingOut}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors disabled:opacity-50"
            >
              {isLoggingOut ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogOut className="w-4 h-4" />}
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-12 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-display font-bold text-foreground">Profile Settings</h1>
            <p className="text-muted-foreground mt-2">
              Update your personal information, biography, and social links. Changes will be reflected immediately on the public site.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-card border border-border rounded-3xl p-6 md:p-8 shadow-sm"
          >
            {profileLoading ? (
              <div className="flex flex-col items-center justify-center py-12">
                <Loader2 className="w-8 h-8 text-primary animate-spin mb-4" />
                <p className="text-muted-foreground">Loading profile data...</p>
              </div>
            ) : (
              <ProfileForm profile={profile || null} />
            )}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
