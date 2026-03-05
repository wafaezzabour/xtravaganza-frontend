import butterflySprite from '../../assets/butterfly-sprite.png';
import { Element } from '../data/quiz';

interface ElementOrbProps {
  element: Element;
  isActive?: boolean;
  size?: number;
}

// Sprite order left→right: Fire (0), Air (1), Earth (2), Water (3)
const spriteIndex: Record<Element, number> = {
  fire:  0,
  air:   1,
  earth: 2,
  water: 3,
};

export function ElementOrb({ element, isActive = false, size = 24 }: ElementOrbProps) {
  const idx  = spriteIndex[element];
  // 4 equal columns → position percentage within remaining space
  const xPct = idx === 0 ? 0 : idx === 3 ? 100 : (idx / 3) * 100;

  return (
    <div className="p-[0px] m-[0px]"
      style={{
        width:              size,
        height:             size,
        backgroundImage:    `url(${butterflySprite})`,
        backgroundSize:     '400% auto',
        backgroundPosition: `${xPct}% 50%`,
        backgroundRepeat:   'no-repeat',
        opacity:            isActive ? 1 : 0.35,
        transition:         'opacity 0.4s ease, width 0.3s ease, height 0.3s ease',
        flexShrink:         0,
      }}
    />
  );
}
