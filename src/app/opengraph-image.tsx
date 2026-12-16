import { ImageResponse } from 'next/og'

export const alt =
  'Give People Hope — fundraising that shows where the money goes'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#fbf7f0',
          padding: '64px 72px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            right: -140,
            top: -120,
            width: 520,
            height: 520,
            borderRadius: 520,
            background: '#f0b24c',
            opacity: 0.55,
            display: 'flex',
          }}
        />

        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 20,
              background: '#0e5a3a',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                position: 'absolute',
                bottom: 22,
                width: 40,
                height: 20,
                borderTopLeftRadius: 40,
                borderTopRightRadius: 40,
                background: '#f0b24c',
                display: 'flex',
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: 22,
                width: 48,
                height: 4,
                borderRadius: 4,
                background: '#fbf7f0',
                display: 'flex',
              }}
            />
          </div>
          <div
            style={{
              fontSize: 34,
              fontWeight: 600,
              color: '#12211b',
              letterSpacing: -0.5,
              display: 'flex',
            }}
          >
            Give People Hope
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            maxWidth: 900,
            gap: 22,
          }}
        >
          <div
            style={{
              fontSize: 82,
              fontWeight: 700,
              lineHeight: 1.04,
              color: '#12211b',
              letterSpacing: -2.5,
              display: 'flex',
            }}
          >
            Fundraising that shows where the money goes.
          </div>
          <div
            style={{
              fontSize: 30,
              lineHeight: 1.35,
              color: '#4b5d55',
              display: 'flex',
            }}
          >
            Verified causes. Money straight to the cause’s own account. No cut
            of donations.
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 64,
              height: 8,
              borderRadius: 8,
              background: '#0e5a3a',
              display: 'flex',
            }}
          />
          <div
            style={{
              fontSize: 24,
              color: '#4b5d55',
              display: 'flex',
            }}
          >
            givepeoplehope.org
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
