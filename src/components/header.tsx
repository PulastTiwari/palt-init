import Link from "next/link";
import { getUser } from "@/lib/auth";
import { UserMenu } from "@/components/auth/user-menu";
import { Button } from "@/components/ui/button";

export async function Header() {
  const user = await getUser();

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Glassmorphism background */}
      <div className="absolute inset-0 bg-[#F8FAFC]/80 backdrop-blur-xl border-b border-[#E2E8F0]/50" />
      
      <div className="container mx-auto px-4 py-4 relative">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0F172A] to-[#334155] flex items-center justify-center shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-xl bg-[#3B82F6]/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <span className="text-xl font-bold text-[#0F172A] tracking-tight">
              Palt<span className="text-[#3B82F6]">Init</span>
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a
              href="#features"
              className="text-sm font-medium text-[#64748B] hover:text-[#0F172A] transition-colors duration-200"
            >
              Features
            </a>
            <a
              href="#how-it-works"
              className="text-sm font-medium text-[#64748B] hover:text-[#0F172A] transition-colors duration-200"
            >
              How It Works
            </a>
            <a
              href="#testimonials"
              className="text-sm font-medium text-[#64748B] hover:text-[#0F172A] transition-colors duration-200"
            >
              Testimonials
            </a>
            <a
              href="https://github.com/yourusername/palt-init"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-[#64748B] hover:text-[#0F172A] transition-colors duration-200 flex items-center gap-1.5"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
              </svg>
              GitHub
            </a>
          </nav>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3">
            {user ? (
              <UserMenu
                user={{
                  email: user.email,
                  user_metadata: user.user_metadata,
                }}
              />
            ) : (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-[#64748B] hover:text-[#0F172A] hover:bg-[#D9EAFD]/50"
                  asChild
                >
                  <Link href="/login">Sign In</Link>
                </Button>
                <Button
                  size="sm"
                  className="bg-[#0F172A] hover:bg-[#1E293B] text-white shadow-lg shadow-[#0F172A]/10 hover:shadow-xl hover:shadow-[#0F172A]/20 transition-all duration-300"
                  asChild
                >
                  <Link href="/signup">Get Started Free</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

