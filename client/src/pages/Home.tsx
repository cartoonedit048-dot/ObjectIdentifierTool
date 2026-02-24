import { useProfile } from "@/hooks/use-profile";
import { Github, Linkedin, Mail, Loader2, Lock } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Home() {
  const { data: profile, isLoading, error } = useProfile();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background bg-grid-pattern flex flex-col items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 text-center">
        <p className="text-destructive font-medium text-lg">Unable to load profile</p>
        <p className="text-muted-foreground mt-2">Please try again later.</p>
      </div>
    );
  }

  // Determine what to show if no profile data exists yet
  const displayProfile = profile || {
    name: "Profile Setup Pending",
    bio: "This portfolio hasn't been configured yet. If you are the owner, please log in to the admin dashboard to set up your information.",
    githubUrl: null,
    linkedinUrl: null,
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex flex-col">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent/30 blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.3] pointer-events-none" />

      <main className="flex-1 flex flex-col items-center justify-center p-6 md:p-12 lg:p-24 relative z-10">
        <motion.div 
          className="w-full max-w-3xl glass p-8 md:p-16 rounded-[2rem] text-center"
          variants={containerVariants}
          initial="hidden"
          animate="show"
        >
          {/* Avatar Placeholder / Graphic */}
          <motion.div variants={itemVariants} className="mx-auto w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-tr from-primary to-accent shadow-xl shadow-primary/20 flex items-center justify-center mb-8 border-4 border-background">
            <span className="text-4xl md:text-5xl font-display font-bold text-primary-foreground">
              {displayProfile.name.charAt(0).toUpperCase()}
            </span>
          </motion.div>

          <motion.h1 
            variants={itemVariants}
            className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-foreground tracking-tight text-balance mb-6"
          >
            {displayProfile.name}
          </motion.h1>

          <motion.div variants={itemVariants} className="w-16 h-1.5 bg-primary rounded-full mx-auto mb-8" />

          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl lg:text-2xl text-muted-foreground leading-relaxed text-balance max-w-2xl mx-auto mb-12"
          >
            {displayProfile.bio}
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-4">
            {displayProfile.githubUrl && (
              <a 
                href={displayProfile.githubUrl} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-foreground text-background font-medium hover:scale-105 hover:shadow-lg transition-all duration-300"
              >
                <Github className="w-5 h-5" />
                <span>GitHub</span>
              </a>
            )}
            
            {displayProfile.linkedinUrl && (
              <a 
                href={displayProfile.linkedinUrl} 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#0077b5] text-white font-medium hover:scale-105 hover:shadow-lg hover:shadow-[#0077b5]/25 transition-all duration-300"
              >
                <Linkedin className="w-5 h-5" />
                <span>LinkedIn</span>
              </a>
            )}

            {/* If no links, show a disabled contact button just for aesthetic completion if missing */}
            {!displayProfile.githubUrl && !displayProfile.linkedinUrl && profile && (
               <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-secondary text-secondary-foreground font-medium cursor-default">
                 <Mail className="w-5 h-5" />
                 <span>Contact</span>
               </button>
            )}
          </motion.div>
        </motion.div>
      </main>

      {/* Hidden/Subtle Admin Link */}
      <footer className="py-6 px-8 flex justify-end relative z-10">
        <Link 
          href="/admin" 
          className="flex items-center justify-center w-10 h-10 rounded-full text-muted-foreground/30 hover:text-foreground hover:bg-secondary transition-all duration-300"
          title="Admin Dashboard"
        >
          <Lock className="w-4 h-4" />
        </Link>
      </footer>
    </div>
  );
}
