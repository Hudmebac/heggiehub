import { Header } from '@/components/header';
import { HeroSection } from '@/components/hero-section';
import { ProjectsExplorer } from '@/components/projects-explorer';
import { GallerySection } from '@/components/gallery-section';
import { JukeboxSection } from '@/components/jukebox-section';
import { BioSection } from '@/components/bio-section';
import { Footer } from '@/components/footer';
import { features, playAreaFeatures, usefulTools } from '@/data/projects';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-grow">
        <HeroSection
          projects={features.length}
          playArea={playAreaFeatures.length}
          tools={usefulTools.length}
        />
        <ProjectsExplorer />
        <GallerySection />
        <JukeboxSection />
        <BioSection />
      </main>
      <Footer />
    </div>
  );
}
