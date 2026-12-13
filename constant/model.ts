export const Model = {
  'Gemini 4 Hydrogen': 'gemini-4-hydrogen',
  'Gemini 3.8 Flash': 'gemini-3.8-flash',
  'Gemini 3.5 Flash-Lite': 'gemini-3.5-flash-lite',
  'Gemini 3.1 Flash-Lite': 'gemini-3.1-flash-lite',
} as const

export type Model = (typeof Model)[keyof typeof Model]

export const DefaultModel = Model['Gemini 4 Hydrogen']
export const DefaultModelList: string[] = Object.values(Model)

export const LegacyVisionModel = ['gemini-pro-vision', 'gemini-1.0-pro-vision', 'gemini-1.0-pro-vision-latest'] as const

export const LegacyTextModel = ['gemini-pro', 'gemini-1.0-pro', 'gemini-1.0-pro-latest'] as const

export const LegacyModel = [...LegacyTextModel, ...LegacyVisionModel] as const

export function supportsSystemInstruction(model: string) {
  return !LegacyModel.includes(model as (typeof LegacyModel)[number])
}
