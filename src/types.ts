export type DiagramKey =
  | 'fourForces'
  | 'atmosphere'
  | 'airfoil'
  | 'venturi'
  | 'liftDrag'
  | 'mach'

export type LessonIcon =
  | 'plane'
  | 'wind'
  | 'airfoil'
  | 'gauge'
  | 'lift'
  | 'rocket'

export interface ConceptCardData {
  type: 'concept'
  id: string
  title: string
  body: string
  formula?: string
  formulaCaption?: string
  diagram: DiagramKey
  bullets?: string[]
}

export interface ChoiceOption {
  label: string
  formula?: string
}

export interface ChoiceCardData {
  type: 'choice'
  id: string
  prompt: string
  formula?: string
  options: ChoiceOption[]
  correctIndex: number
  explanation: string
}

export interface AirfoilTarget {
  kind: 'lift' | 'coefficient' | 'efficiency'
  minLift?: number
  minCL?: number
  minLD?: number
  requireNoStall: boolean
}

export interface AtmosphereTarget {
  kind: 'atmosphere'
  minAltitude: number
  minQ: number
}

export interface VenturiPressureTarget {
  kind: 'pressureDrop'
  minDeltaP: number
  maxMach: number
}

export interface VenturiMachTarget {
  kind: 'mach'
  minMach: number
  maxMach: number
  minPressure: number
}

export type VenturiTarget = VenturiPressureTarget | VenturiMachTarget

interface SimulatorBase {
  type: 'simulator'
  id: string
  title: string
  description: string
  targetLabel: string
  hint: string
}

export interface AirfoilSimulatorCard extends SimulatorBase {
  variant: 'airfoil'
  target: AirfoilTarget
}

export interface AtmosphereSimulatorCard extends SimulatorBase {
  variant: 'atmosphere'
  target: AtmosphereTarget
}

export interface VenturiSimulatorCard extends SimulatorBase {
  variant: 'venturi'
  target: VenturiTarget
}

export type SimulatorCardData =
  | AirfoilSimulatorCard
  | AtmosphereSimulatorCard
  | VenturiSimulatorCard

export type LessonCard = ConceptCardData | ChoiceCardData | SimulatorCardData

export interface Lesson {
  id: string
  code: string
  title: string
  subtitle: string
  icon: LessonIcon
  cards: LessonCard[]
}

export interface Unit {
  id: string
  order: number
  title: string
  subtitle: string
  description: string
  lessons: Lesson[]
}

export interface LessonResult {
  correct: boolean
  explanation: string
}
