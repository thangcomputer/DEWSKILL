'use client';

import { DewIcon, DewIconBox } from '@/components/dewskill/DewIcon';

/**
 * Bộ icon chuẩn hóa cho Section "Tự học mà vẫn có động lực":
 * - Mục tiêu & Lộ trình: fluent-emoji:direct-hit (28px)
 * - Chuỗi ngày học (Streak): fluent-emoji:fire (28px)
 * - Video tương tác: PlayCircle weight="duotone" size={24}
 * - Thử thách & Học như chơi game: fluent-emoji:video-game (28px)
 */
export function MotivationCardIcon3D({ iconKey, className = '' }) {
  return (
    <DewIconBox size="lg" className={className}>
      {iconKey === 'signpost-3d' ? (
        <DewIcon icon="fluent-emoji:direct-hit" size={28} />
      ) : iconKey === 'bolt-3d' ? (
        <DewIcon icon="fluent-emoji:fire" size={28} />
      ) : iconKey === 'play-3d' ? (
        <DewIcon
          name="PlayCircle"
          weight="duotone"
          size={24}
          color="var(--dew-primary-600)"
        />
      ) : (
        <DewIcon icon="fluent-emoji:video-game" size={28} />
      )}
    </DewIconBox>
  );
}

export function MotivationFloatArt3D({ artKey, className = '' }) {
  if (artKey === 'float-streak') {
    return <DewIcon icon="fluent-emoji:fire" size={44} className={className} />;
  }
  if (artKey === 'float-xp-coin') {
    return <DewIcon icon="fluent-emoji:trophy" size={44} className={className} />;
  }
  if (artKey === 'float-ai-spark') {
    return <DewIcon icon="fluent-emoji:direct-hit" size={44} className={className} />;
  }
  return (
    <DewIcon
      name="PlayCircle"
      weight="duotone"
      size={44}
      color="var(--dew-primary-600)"
      className={className}
    />
  );
}
