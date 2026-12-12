'use client';

import dynamic from 'next/dynamic';
import {useApp} from '@/lib/store';

// The whole three.js bundle is code-split and only fetched on capable devices.
const Scene = dynamic(() => import('@/components/three/scene'), {ssr: false});

/** 2D stand-in used on first paint, low-power devices and reduced motion. */
function FallbackBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute right-[8%] top-[18%] h-[min(44vw,440px)] w-[min(44vw,440px)] rounded-full opacity-60"
        style={{backgroundImage: 'radial-gradient(circle at 26% 25%, transparent 15%, rgba(7,7,10,0.3) 48%, #07070a 78%), url(/space/moon-color.jpg)', backgroundSize: 'cover', boxShadow: '0 0 75px rgba(150,170,200,0.06)'}} />
      <div
        className="absolute -left-[15%] bottom-[-10%] h-[55vmax] w-[55vmax] rounded-full bg-[radial-gradient(circle_at_center,rgba(130,150,180,0.08),transparent_60%)] blur-2xl"
        style={{animationDelay: '-9s'}}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#07070a_85%)]" />
    </div>
  );
}

export default function Stage() {
  const tier = useApp(s => s.tier);
  const reducedMotion = useApp(s => s.reducedMotion);
  const show3D = !reducedMotion && (tier === 'mid' || tier === 'high');
  return (
    <>
      <FallbackBackdrop />
      {show3D && <Scene />}
    </>
  );
}
