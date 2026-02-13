import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { Play, Loader2, AlertCircle, Trash2, Wifi, Monitor, Zap, Globe } from 'lucide-react';
import { usePersistedStreamUrl } from '../hooks/usePersistedStreamUrl';
import { PerformancePanel } from './PerformancePanel';

export function StreamPlayer() {
  const { url: savedUrl, setUrl: saveUrl, clearUrl } = usePersistedStreamUrl();
  const [inputUrl, setInputUrl] = useState(savedUrl || '');
  const [currentUrl, setCurrentUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (savedUrl) {
      setInputUrl(savedUrl);
    }
  }, [savedUrl]);

  const handleLoadStream = () => {
    if (!inputUrl.trim()) {
      setError('Please enter a valid stream URL');
      return;
    }

    setError(null);
    setIsLoading(true);
    setCurrentUrl(inputUrl.trim());
    saveUrl(inputUrl.trim());
  };

  const handleClearSaved = () => {
    clearUrl();
    setInputUrl('');
    setCurrentUrl(null);
    setError(null);
  };

  const handleVideoError = () => {
    setError('Failed to load the stream. Please check the URL and try again. Make sure the URL is accessible and in a supported format (e.g., .mp4, .m3u8).');
    setIsLoading(false);
  };

  const handleVideoCanPlay = () => {
    setIsLoading(false);
    setError(null);
  };

  return (
    <div className="space-y-8">
      {/* Stream Input Section */}
      <Card className="border-primary/20 shadow-glow-primary">
        <CardHeader>
          <CardTitle className="text-2xl font-display text-primary">Load Your Stream</CardTitle>
          <CardDescription>
            Enter a video stream URL (HLS .m3u8, direct .mp4, or other supported formats)
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <Input
              type="url"
              placeholder="https://example.com/stream.m3u8"
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleLoadStream()}
              className="flex-1 bg-background/50 border-primary/30 focus:border-primary"
            />
            <div className="flex gap-2">
              <Button
                onClick={handleLoadStream}
                disabled={isLoading}
                className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow-primary"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Loading
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Load
                  </>
                )}
              </Button>
              {savedUrl && (
                <Button
                  onClick={handleClearSaved}
                  variant="outline"
                  className="border-accent/30 hover:bg-accent/10"
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear
                </Button>
              )}
            </div>
          </div>

          {error && (
            <Alert variant="destructive" className="border-destructive/50">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>

      {/* Video Player Section */}
      {currentUrl && (
        <Card className="border-accent/20 shadow-glow-accent">
          <CardHeader>
            <CardTitle className="text-xl font-display text-accent">Stream Player</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative bg-black rounded-lg overflow-hidden aspect-video">
              <video
                ref={videoRef}
                src={currentUrl}
                controls
                controlsList="nodownload"
                className="w-full h-full"
                onError={handleVideoError}
                onCanPlay={handleVideoCanPlay}
                onLoadedData={handleVideoCanPlay}
              >
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Performance Panel */}
            {videoRef.current && <PerformancePanel videoElement={videoRef.current} />}
          </CardContent>
        </Card>
      )}

      {/* Low-Lag Tips Section */}
      <Card className="border-primary/10">
        <CardHeader>
          <CardTitle className="text-xl font-display flex items-center gap-2">
            <Zap className="w-5 h-5 text-accent" />
            Low-Lag Tips
          </CardTitle>
          <CardDescription>
            Optimize your streaming experience with these practical tips
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Wifi className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Use Wired Connection</h3>
                  <p className="text-sm text-muted-foreground">
                    Ethernet provides more stable bandwidth and lower latency than Wi-Fi
                  </p>
                </div>
              </div>
              <Separator className="opacity-50" />
              <div className="flex items-start gap-3">
                <Monitor className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Lower Resolution</h3>
                  <p className="text-sm text-muted-foreground">
                    If available in your stream, choose 720p or lower for reduced buffering
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Zap className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Close Background Apps</h3>
                  <p className="text-sm text-muted-foreground">
                    Free up CPU and network resources by closing unnecessary applications
                  </p>
                </div>
              </div>
              <Separator className="opacity-50" />
              <div className="flex items-start gap-3">
                <Globe className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">Choose Nearby Servers</h3>
                  <p className="text-sm text-muted-foreground">
                    If your stream source offers region selection, pick the closest one
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
