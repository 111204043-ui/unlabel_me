import { FlowerId } from '../../data/content';
import { AnemoneSvg } from './AnemoneSvg';
import { CosmosSvg } from './CosmosSvg';
import { LilySvg } from './LilySvg';
import { VioletSvg } from './VioletSvg';

interface BotanicalIllustrationProps {
  id: FlowerId;
  removedCount: number;
  justBloomed?: boolean;
}

export function BotanicalIllustration({
  id,
  removedCount,
  justBloomed,
}: BotanicalIllustrationProps) {
  switch (id) {
    case 'lily':
      return <LilySvg removedCount={removedCount} justBloomed={justBloomed} />;
    case 'violet':
      return <VioletSvg removedCount={removedCount} justBloomed={justBloomed} />;
    case 'anemone':
      return <AnemoneSvg removedCount={removedCount} justBloomed={justBloomed} />;
    case 'cosmos':
      return <CosmosSvg removedCount={removedCount} justBloomed={justBloomed} />;
  }
}
