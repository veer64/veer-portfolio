import ChooseYourRead from '@/components/ChooseYourRead';
import SectionBreak from '@/components/SectionBreak';
import RootsBrother from '@/components/RootsBrother';
import Cover from '@/components/Cover';
import RootsSophomoreSenior from '@/components/RootsSophomoreSenior';
import RootsTwoEducations from '@/components/RootsTwoEducations';
import RootsReceipts from '@/components/RootsReceipts';
import HustleScoreboard from '@/components/HustleScoreboard';
import HustleNYL from '@/components/HustleNYL';
import HustleTechMahindra from '@/components/HustleTechMahindra';
import HustleTredence from '@/components/HustleTredence';
import ResearchShelf from '@/components/ResearchShelf';
import TheMove from '@/components/TheMove';
import TheNext from '@/components/TheNext';
import Closing from '@/components/Closing';
import CoverStory from '@/components/CoverStory';

export default function Home() {
  return (
    <>
      <section id="cover" className="page-section">
        <Cover />
      </section>

      <SectionBreak label="Reader's Cut" />

      <ChooseYourRead />

      <SectionBreak label="Cover Story" />

      <section id="cover-story" className="page-section">
        <CoverStory />
      </section>

      <section id="roots" className="page-section">
        <RootsBrother />
        <RootsSophomoreSenior />
        <RootsTwoEducations />
        <RootsReceipts />
      </section>

      <section id="hustle" className="page-section">
        <HustleScoreboard />
        <HustleNYL />
        <HustleTechMahindra />

        <SectionBreak label="Feature 03 · Tredence" />

        <HustleTredence />

        <SectionBreak label="The Research Shelf" />

        <ResearchShelf />
      </section>

      <section id="the-move" className="page-section">
        <TheMove />
      </section>

      <section id="the-next" className="page-section">
        <TheNext />
      </section>

      <section id="closing" className="page-section">
        <Closing />
      </section>
    </>
  );
}