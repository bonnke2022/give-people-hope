export type SceneKey =
  | 'clinic'
  | 'library'
  | 'water'
  | 'school'
  | 'surgery'
  | 'gaza'

/**
 * One family of colours across every illustration. The calm comes from the
 * repetition: same light, same horizon, different motif. Never a rainbow.
 */
export type Palette = {
  skyTop: string
  skyMid: string
  skyBottom: string
  sun: string
  far: string
  mid: string
  near: string
  paper: string
  ink: string
  accent: string
}

const dawn: Palette = {
  skyTop: '#F7EEDF',
  skyMid: '#FBF4E8',
  skyBottom: '#FDF9F2',
  sun: '#E9A94E',
  far: '#CFE0D4',
  mid: '#A8C6B2',
  near: '#6E9A82',
  paper: '#FFFCF7',
  ink: '#0E5A3A',
  accent: '#D98A24',
}

export const palettes: Record<SceneKey, Palette> = {
  clinic: dawn,
  // Warmer, indoors: lamplight and timber.
  library: {
    ...dawn,
    skyTop: '#F4E7CF',
    skyMid: '#F9EFDD',
    sun: '#DFA84F',
    far: '#E3D3B6',
    mid: '#C9B08A',
    near: '#8A6A45',
    accent: '#B4762A',
  },
  // Cooler, wetter: mist over water.
  water: {
    ...dawn,
    skyTop: '#E9F1EC',
    skyMid: '#F4F7F0',
    far: '#CFE4E1',
    mid: '#A7CBC6',
    near: '#5E938D',
    accent: '#3E7F79',
  },
  school: {
    ...dawn,
    skyTop: '#F4EEE0',
    mid: '#E0E8D8',
    far: '#D9E4D5',
    near: '#7BA07C',
  },
  surgery: {
    ...dawn,
    skyTop: '#F6EDE4',
    skyMid: '#FBF5ED',
    far: '#E4D6C8',
    mid: '#C8B3A0',
    near: '#8A6E5B',
    accent: '#C4694F',
  },
  gaza: {
    ...dawn,
    skyTop: '#F8E7CE',
    skyMid: '#FBEFD9',
    skyBottom: '#FDF6EA',
    sun: '#E8A24A',
    far: '#DCCBA9',
    mid: '#C2AE86',
    near: '#7E8A63',
    accent: '#A8894E',
  },
}

export const fallbackPalette = dawn
