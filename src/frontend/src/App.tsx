import { useEffect } from 'react';
import { StreamPlayer } from './components/StreamPlayer';
import { Gamepad2, AlertTriangle } from 'lucide-react';
import { SiX, SiGithub } from 'react-icons/si';

function App() {
  useEffect(() => {
    // Set dark mode by default for retro night-drive theme
    document.documentElement.classList.add('dark');
  }, []);

  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'stream-player'
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Hero Section with Background */}
      <header className="relative overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/generated/hero-bg.dim_1920x1080.png"
            alt=""
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
          <div className="scanline absolute inset-0" />
        </div>

        {/* Header Content */}
        <div className="relative z-10 container mx-auto px-4 py-8">
          <div className="flex items-center gap-3 mb-6">
            <img
              src="/assets/generated/gamepad-icon.dim_256x256.png"
              alt="Gamepad"
              className="w-12 h-12 md:w-16 md:h-16"
            />
            <h1 className="text-3xl md:text-5xl font-display font-bold text-primary text-glow">
              Stream Player
            </h1>
          </div>

          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mb-8">
            A low-latency video stream player for your gaming content. Bring your own stream URL and enjoy smooth playback.
          </p>

          {/* Disclaimer Alert */}
          <div className="max-w-4xl bg-card/80 backdrop-blur-sm border-2 border-accent/30 rounded-lg p-6 mb-8">
            <div className="flex gap-4">
              <AlertTriangle className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
              <div className="space-y-2">
                <h2 className="text-xl font-display font-bold text-accent">
                  Important Disclaimer
                </h2>
                <div className="text-sm text-foreground/90 space-y-2">
                  <p>
                    <strong>This application does NOT provide, include, or distribute GTA San Andreas or any copyrighted game files, installers, ROMs, ISOs, or game assets.</strong>
                  </p>
                  <p>
                    This is a simple video stream player. You must provide your own legal stream or video URL (such as HLS .m3u8 or direct .mp4 links). Performance and lag depend entirely on your source stream quality, your network connection, and your device capabilities.
                  </p>
                  <p className="text-muted-foreground text-xs">
                    By using this application, you confirm that any content you stream is legally obtained and you have the right to access it.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        <StreamPlayer />
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 bg-card/30 backdrop-blur-sm mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>© {currentYear}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                Built with <span className="text-destructive">♥</span> using{' '}
                <a
                  href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:text-primary/80 transition-colors font-medium"
                >
                  caffeine.ai
                </a>
              </span>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="Twitter"
              >
                <SiX className="w-5 h-5" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
                aria-label="GitHub"
              >
                <SiGithub className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
