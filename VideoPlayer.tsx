import { useState } from 'react';
import { Play, Settings } from 'lucide-react';

interface VideoPlayerProps {
  videoUrl: string;
  onVideoUrlChange: (url: string) => void;
  isAdmin: boolean;
}

export const VideoPlayer = ({ videoUrl, onVideoUrlChange, isAdmin }: VideoPlayerProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempUrl, setTempUrl] = useState(videoUrl);

  const getEmbedUrl = (url: string) => {
    // YouTube
    const youtubeMatch = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
    if (youtubeMatch) {
      return `https://www.youtube.com/embed/${youtubeMatch[1]}?autoplay=1&controls=0&modestbranding=1`;
    }
    
    // Vimeo
    const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
    if (vimeoMatch) {
      return `https://player.vimeo.com/video/${vimeoMatch[1]}?autoplay=1`;
    }
    
    return url;
  };

  const handleSave = () => {
    onVideoUrlChange(tempUrl);
    setIsEditing(false);
  };

  return (
    <div className="relative w-full aspect-video bg-secondary rounded-lg overflow-hidden border border-border/50">
      {videoUrl ? (
        <iframe
          src={getEmbedUrl(videoUrl)}
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center gap-4">
          <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center">
            <Play className="w-10 h-10 text-primary" />
          </div>
          <p className="text-muted-foreground text-sm">
            {isAdmin ? 'Clique no ⚙️ para adicionar o vídeo' : 'Aguardando transmissão...'}
          </p>
        </div>
      )}

      {isAdmin && (
        <button
          onClick={() => setIsEditing(true)}
          className="absolute top-3 right-3 p-2 bg-background/80 backdrop-blur-sm rounded-full hover:bg-background transition-colors"
        >
          <Settings className="w-4 h-4 text-foreground" />
        </button>
      )}

      {isEditing && (
        <div className="absolute inset-0 bg-white/95 backdrop-blur-sm flex flex-col items-center justify-center gap-4 p-4">
          <h3 className="text-lg font-semibold">URL do Vídeo</h3>
          <input
            type="text"
            value={tempUrl}
            onChange={(e) => setTempUrl(e.target.value)}
            placeholder="Cole a URL do YouTube ou Vimeo"
            className="w-full max-w-md px-4 py-3 bg-secondary border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <div className="flex gap-3">
            <button
              onClick={() => setIsEditing(false)}
              className="px-4 py-2 bg-secondary text-foreground rounded-lg hover:bg-muted transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity"
            >
              Salvar
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
