import type { CampaignCategory, Scene } from '@/lib/campaigns'
import { fallbackPalette } from './palettes'
import { Birds, Grain, Hills, Sky, Sun, Vignette } from './primitives'
import { ClinicScene } from './scenes/clinic'
import { GazaScene } from './scenes/gaza'
import { LibraryScene } from './scenes/library'
import { SchoolScene } from './scenes/school'
import { SurgeryScene } from './scenes/surgery'
import { WaterScene } from './scenes/water'

type Props = {
  category: CampaignCategory
  scene?: Scene
  /** Unique per campaign so gradient ids never collide on a listing page. */
  uid?: string
  className?: string
}

function DefaultScene({ id, category }: { id: string; category: CampaignCategory }) {
  const p = fallbackPalette
  return (
    <>
      <Sky id={id} palette={p} />
      <Sun id={id} x={478} y={108} r={34} color={p.sun} />
      <Hills palette={p} />
      <Birds x={196} y={112} color={p.ink} />
      <text x="24" y="336" fontSize="11" letterSpacing="3" fill={p.ink} opacity="0.35" aria-hidden="true">
        {category.toUpperCase()}
      </text>
      <Grain id={id} />
      <Vignette id={id} />
    </>
  )
}

export function CampaignArt({ category, scene, uid, className = '' }: Props) {
  const id = `art-${uid ?? scene ?? category}`.replace(/[^a-zA-Z0-9-]/g, '')

  return (
    <svg
      viewBox="0 0 640 360"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
      role="presentation"
    >
      {scene === 'clinic' && <ClinicScene id={id} />}
      {scene === 'library' && <LibraryScene id={id} />}
      {scene === 'water' && <WaterScene id={id} />}
      {scene === 'school' && <SchoolScene id={id} />}
      {scene === 'surgery' && <SurgeryScene id={id} />}
      {scene === 'gaza' && <GazaScene id={id} />}
      {!scene && <DefaultScene id={id} category={category} />}
    </svg>
  )
}
