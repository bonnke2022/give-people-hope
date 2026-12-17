import { CheckField, TextAreaField } from './fields'
import type { StageProps } from './types'

export function StageImages({ draft, set, errors }: StageProps) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-semibold text-ink">Images</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Real, approved images only. Uploads are not open yet — describe what you can
          provide and confirm the rights now.
        </p>
      </div>

      <TextAreaField
        id="imageNotes"
        label="What images can you provide?"
        value={draft.imageNotes}
        onChange={(value) => set('imageNotes', value)}
        rows={4}
        hint="Say who took them and who appears in them. Stock photos are not used as real people."
        error={errors.imageNotes}
      />

      <div className="space-y-4 rounded-xl border border-rule bg-sand/50 p-4">
        <CheckField
          id="imageRightsConfirmed"
          checked={draft.imageRightsConfirmed}
          onChange={(value) => set('imageRightsConfirmed', value)}
          error={errors.imageRightsConfirmed}
        >
          I have the right to give these images to GivePeopleHope for this fundraiser.
        </CheckField>

        <CheckField
          id="photoConsentConfirmed"
          checked={draft.photoConsentConfirmed}
          onChange={(value) => set('photoConsentConfirmed', value)}
          error={errors.photoConsentConfirmed}
        >
          Anyone identifiable in the images has agreed to them being used.
        </CheckField>

        <CheckField
          id="noStockImagesConfirmed"
          checked={draft.noStockImagesConfirmed}
          onChange={(value) => set('noStockImagesConfirmed', value)}
          error={errors.noStockImagesConfirmed}
        >
          I will not present stock or unrelated photos as the person or place this fundraiser helps.
        </CheckField>
      </div>
    </div>
  )
}
