import { useServerStatus } from './hooks/useServerStatus';
import { Users, Wifi, WifiOff, Loader2, Gamepad2, Server } from 'lucide-react';
import { SiDiscord } from 'react-icons/si';

function App() {
  const { data: serverStatus, isLoading, isError } = useServerStatus();

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background image with overlay */}
      <div 
        className="fixed inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-20"
        style={{ backgroundImage: 'url(/assets/generated/anarchy-hero-bg.dim_1600x900.png)' }}
      />
      <div className="fixed inset-0 z-0 bg-gradient-to-b from-background/80 via-background/90 to-background" />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="w-full py-6 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-center tracking-tight">
              <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-pulse-glow">
                Lylaex Anarchy
              </span>
            </h1>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
            {/* Hero Section with Live Status */}
            <section className="glass-card rounded-2xl p-6 sm:p-8 border border-primary/20 shadow-glow">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                <div className="flex-1 text-center sm:text-left">
                  <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-foreground">
                    Join the Chaos
                  </h2>
                  <p className="text-muted-foreground text-sm sm:text-base">
                    Experience true anarchy in Minecraft. No rules, no limits.
                  </p>
                </div>
                
                {/* Live Status Indicator */}
                <div className="flex items-center gap-3 px-6 py-3 rounded-xl bg-accent/30 border border-accent/40 backdrop-blur-sm">
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
                      <span className="text-sm font-medium text-muted-foreground">Checking...</span>
                    </>
                  ) : isError ? (
                    <>
                      <WifiOff className="w-5 h-5 text-destructive" />
                      <span className="text-sm font-medium text-destructive">Error</span>
                    </>
                  ) : serverStatus?.online ? (
                    <>
                      <div className="relative">
                        <Wifi className="w-5 h-5 text-green-500" />
                        <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-ping" />
                      </div>
                      <span className="text-sm font-medium text-green-500">Online</span>
                    </>
                  ) : (
                    <>
                      <WifiOff className="w-5 h-5 text-muted-foreground" />
                      <span className="text-sm font-medium text-muted-foreground">Offline</span>
                    </>
                  )}
                </div>
              </div>

              {/* Player Count - Large Display */}
              {!isLoading && !isError && serverStatus?.online && (
                <div className="mt-8 pt-6 border-t border-border/50">
                  <div className="flex items-center justify-center gap-4">
                    <Users className="w-8 h-8 text-primary" />
                    <div className="text-center">
                      <div className="text-4xl sm:text-5xl font-bold text-foreground">
                        {serverStatus.players?.online ?? 0}
                        <span className="text-2xl sm:text-3xl text-muted-foreground">
                          /{serverStatus.players?.max ?? 900}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mt-1">Players Online</p>
                    </div>
                  </div>
                </div>
              )}
            </section>

            {/* Server Details Grid */}
            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {/* Max Players */}
              <div className="glass-card rounded-xl p-6 border border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-glow-sm">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">Player Capacity</h3>
                    <p className="text-2xl font-bold text-primary">Up to 900</p>
                    <p className="text-xs text-muted-foreground mt-1">Maximum players</p>
                  </div>
                </div>
              </div>

              {/* CrossPlay */}
              <div className="glass-card rounded-xl p-6 border border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-glow-sm">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-accent/10 border border-accent/20">
                    <Gamepad2 className="w-6 h-6 text-accent-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">CrossPlay</h3>
                    <p className="text-2xl font-bold text-accent-foreground">Available</p>
                    <p className="text-xs text-muted-foreground mt-1">Java & Bedrock</p>
                  </div>
                </div>
              </div>

              {/* Bedrock Port */}
              <div className="glass-card rounded-xl p-6 border border-primary/10 hover:border-primary/30 transition-all duration-300 hover:shadow-glow-sm sm:col-span-2 lg:col-span-1">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-secondary/10 border border-secondary/20">
                    <Server className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">Bedrock Port</h3>
                    <p className="text-2xl font-bold text-secondary-foreground">25246</p>
                    <p className="text-xs text-muted-foreground mt-1">For Bedrock players</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Server Address & Discord CTA */}
            <section className="glass-card rounded-2xl p-6 sm:p-8 border border-primary/20 shadow-glow">
              <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-8">
                {/* Server Address */}
                <div className="flex-1 w-full">
                  <h3 className="text-lg font-semibold text-foreground mb-3">Server Address</h3>
                  <div className="bg-accent/20 border border-accent/30 rounded-lg p-4 backdrop-blur-sm">
                    <code className="text-sm sm:text-base font-mono text-foreground break-all">
                      lylaex.pikz.online:25246
                    </code>
                  </div>
                </div>

                {/* Discord Button */}
                <div className="flex flex-col items-center gap-3 w-full lg:w-auto">
                  <p className="text-sm text-muted-foreground">Join our community</p>
                  <a
                    href="https://discord.gg/kSVqG6Pqfa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary to-accent rounded-xl font-bold text-lg text-primary-foreground shadow-lg hover:shadow-glow-lg transition-all duration-300 hover:scale-105 border border-primary/30 w-full lg:w-auto justify-center"
                  >
                    <SiDiscord className="w-6 h-6" />
                    <span>//lylaex</span>
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl -z-10" />
                  </a>
                </div>
              </div>
            </section>

            {/* Additional Server Info */}
            {!isLoading && !isError && serverStatus?.online && serverStatus.version && (
              <section className="glass-card rounded-xl p-6 border border-primary/10">
                <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
                  {serverStatus.version && (
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground">Version:</span>
                      <span>{serverStatus.version}</span>
                    </div>
                  )}
                  {serverStatus.software && (
                    <>
                      <span className="text-border">•</span>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-foreground">Software:</span>
                        <span>{serverStatus.software}</span>
                      </div>
                    </>
                  )}
                </div>
              </section>
            )}
          </div>
        </main>

        {/* Footer */}
        <footer className="w-full py-6 px-4 sm:px-6 lg:px-8 border-t border-border/50 backdrop-blur-sm">
          <div className="max-w-6xl mx-auto text-center text-sm text-muted-foreground">
            <p>
              © {new Date().getFullYear()} Lylaex Anarchy. Built with{' '}
              <span className="text-primary">♥</span> using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== 'undefined' ? window.location.hostname : 'lylaex-anarchy'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-accent transition-colors duration-200 font-medium"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
