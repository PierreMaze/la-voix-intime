import { SITE } from '../../config/site';

export default function HeroVideo() {
  if (!SITE.presentationVideoUrl) return null;
  return (
    <div className="hero-video">
      <iframe
        src={SITE.presentationVideoUrl}
        title="La Voix Intime - Vidéo de présentation"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
}
