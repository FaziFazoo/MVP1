import type {
  AirfoilTarget,
  AtmosphereTarget,
  VenturiTarget,
} from '../types'

export const GAMMA = 1.4
export const R_AIR = 287.05
export const G0 = 9.80665
export const T0 = 288.15
export const P0 = 101325
export const RHO0 = 1.225
export const WING_AREA = 2.5
export const STALL_ALPHA = 15

export interface AtmosphereSample {
  altitude: number
  temperature: number
  pressure: number
  density: number
  soundSpeed: number
}

export interface AirfoilCoefficients {
  cl: number
  cd: number
  stalled: boolean
}

export interface AirfoilForces extends AirfoilCoefficients {
  lift: number
  drag: number
  efficiency: number
  dynamicPressure: number
}

export interface VenturiSample {
  areaRatio: number
  velocity: number
  altitude: number
  atmosphere: AtmosphereSample
  mach: number
  throatVelocity: number
  throatMach: number
  throatPressure: number
  pressureDrop: number
  modelLimited: boolean
  regime: 'Subsonic' | 'Transonic' | 'Supersonic'
}

export const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

export function atmosphereAt(altitude: number): AtmosphereSample {
  const h = clamp(altitude, 0, 20000)
  let temperature: number
  let pressure: number

  if (h <= 11000) {
    temperature = T0 - 0.0065 * h
    pressure = P0 * Math.pow(temperature / T0, G0 / (R_AIR * 0.0065))
  } else {
    temperature = 216.65
    pressure = 22632.06 * Math.exp((-G0 * (h - 11000)) / (R_AIR * temperature))
  }

  const density = pressure / (R_AIR * temperature)
  const soundSpeed = Math.sqrt(GAMMA * R_AIR * temperature)

  return {
    altitude: h,
    temperature,
    pressure,
    density,
    soundSpeed,
  }
}

export function dynamicPressure(density: number, velocity: number) {
  return 0.5 * density * velocity * velocity
}

export function aeroCoefficients(alpha: number): AirfoilCoefficients {
  const a = clamp(alpha, -5, 20)
  const stalled = a > STALL_ALPHA

  let cl: number
  if (a <= STALL_ALPHA) {
    cl = 0.22 + 0.104 * a
  } else {
    // Post-stall lift rolls off smoothly instead of dropping instantly.
    const t = (a - STALL_ALPHA) / 5
    cl = 1.78 - 0.92 * Math.pow(t, 0.62)
  }

  const cd = 0.018 + 0.052 * cl * cl + 0.006 * Math.max(0, a) / 15
  return { cl, cd, stalled }
}

export function airfoilForces(
  alpha: number,
  velocity: number,
  density = RHO0,
): AirfoilForces {
  const { cl, cd, stalled } = aeroCoefficients(alpha)
  const q = dynamicPressure(density, velocity)
  const lift = q * WING_AREA * cl
  const drag = q * WING_AREA * cd

  return {
    cl,
    cd,
    stalled,
    lift,
    drag,
    efficiency: drag > 0 ? lift / drag : 0,
    dynamicPressure: q,
  }
}

export function evaluateAirfoilTarget(
  target: AirfoilTarget,
  forces: AirfoilForces,
  alpha: number,
): { met: boolean; explanation: string } {
  const stallProblem = target.requireNoStall && forces.stalled
  const liftText = `${Math.round(forces.lift).toLocaleString('en-US')} N`
  const clText = forces.cl.toFixed(2)
  const ldText = forces.efficiency.toFixed(1)

  if (stallProblem) {
    return {
      met: false,
      explanation: `At α = ${alpha.toFixed(0)}° the wing is past the ${STALL_ALPHA}° stall angle, so the lift curve has collapsed. Reduce the angle of attack and try again.`,
    }
  }

  if (target.kind === 'lift') {
    const minimum = target.minLift ?? 0
    const met = forces.lift >= minimum
    return {
      met,
      explanation: met
        ? `Nice work — ${liftText} of lift at α = ${alpha.toFixed(0)}° and no stall. The wing is generating enough force to support the target load.`
        : `You are producing ${liftText}. You need at least ${minimum.toLocaleString('en-US')} N — try a little more angle of attack or airspeed.`,
    }
  }

  if (target.kind === 'coefficient') {
    const minimum = target.minCL ?? 0
    const met = forces.cl >= minimum
    return {
      met,
      explanation: met
        ? `C_L = ${clText} at α = ${alpha.toFixed(0)}° — above the target and still attached. Lift coefficient is a property of the wing shape and angle, independent of airspeed.`
        : `C_L is ${clText}. Raise α toward the pre-stall peak to reach ${minimum.toFixed(2)} without crossing 15°.`,
    }
  }

  const minLift = target.minLift ?? 0
  const minLD = target.minLD ?? 0
  const met = forces.lift >= minLift && forces.efficiency >= minLD
  return {
    met,
    explanation: met
      ? `Efficient flight: L/D = ${ldText} with ${liftText} of lift. You are getting strong lift for relatively little drag.`
      : `Right now L/D = ${ldText} and lift = ${liftText}. You need L/D ≥ ${minLD.toFixed(1)} and lift ≥ ${minLift.toLocaleString('en-US')} N. A smaller α can improve efficiency; airspeed can restore lift.`,
  }
}

export function evaluateAtmosphereTarget(
  target: AtmosphereTarget,
  altitude: number,
  q: number,
): { met: boolean; explanation: string } {
  const met = altitude >= target.minAltitude && q >= target.minQ
  if (met) {
    return {
      met,
      explanation: `You are at ${Math.round(altitude).toLocaleString('en-US')} m with q = ${Math.round(q).toLocaleString('en-US')} Pa. Thinner air means you must fly faster to preserve dynamic pressure — exactly what the wing feels.`,
    }
  }

  const missingAltitude = altitude < target.minAltitude
  const missingQ = q < target.minQ
  return {
    met,
    explanation: missingAltitude
      ? `Climb higher than ${target.minAltitude.toLocaleString('en-US')} m while keeping q at ${target.minQ.toLocaleString('en-US')} Pa or more. Thinner air reduces density, so you will need extra airspeed.`
      : missingQ
        ? `Dynamic pressure is only ${Math.round(q).toLocaleString('en-US')} Pa. Increase airspeed to reach ${target.minQ.toLocaleString('en-US')} Pa at this altitude.`
        : 'Keep tuning the altitude and airspeed sliders.',
  }
}

export function venturiSample(
  areaRatio: number,
  velocity: number,
  altitude: number,
): VenturiSample {
  const ratio = clamp(areaRatio, 0.35, 0.95)
  const atmosphere = atmosphereAt(altitude)
  const throatVelocity = velocity / ratio
  const throatMach = throatVelocity / atmosphere.soundSpeed
  const mach = velocity / atmosphere.soundSpeed
  const rawPressureDrop =
    0.5 * atmosphere.density * (throatVelocity ** 2 - velocity ** 2)
  const modelLimited = rawPressureDrop > atmosphere.pressure * 0.85
  const throatPressure = Math.max(
    atmosphere.pressure * 0.05,
    atmosphere.pressure - rawPressureDrop,
  )

  const regime: VenturiSample['regime'] =
    mach < 0.8 ? 'Subsonic' : mach < 1.2 ? 'Transonic' : 'Supersonic'

  return {
    areaRatio: ratio,
    velocity,
    altitude,
    atmosphere,
    mach,
    throatVelocity,
    throatMach,
    throatPressure,
    pressureDrop: rawPressureDrop,
    modelLimited,
    regime,
  }
}

export function evaluateVenturiTarget(
  target: VenturiTarget,
  sample: VenturiSample,
): { met: boolean; explanation: string } {
  if (target.kind === 'pressureDrop') {
    const met =
      sample.pressureDrop >= target.minDeltaP && sample.mach <= target.maxMach
    return {
      met,
      explanation: met
        ? `Throat pressure fell by ${(sample.pressureDrop / 1000).toFixed(1)} kPa while Mach stayed at ${sample.mach.toFixed(2)}. Faster flow through the narrow throat means lower static pressure.`
        : sample.mach > target.maxMach
          ? `Mach is ${sample.mach.toFixed(2)} — above the ${target.maxMach.toFixed(2)} limit for this low-speed Bernoulli model. Reduce airspeed and use a tighter throat ratio instead.`
          : `Pressure drop is ${(sample.pressureDrop / 1000).toFixed(1)} kPa. Aim for at least ${(target.minDeltaP / 1000).toFixed(0)} kPa by tightening the throat or increasing airspeed.`,
    }
  }

  const met =
    sample.mach >= target.minMach &&
    sample.mach <= target.maxMach &&
    sample.throatPressure >= target.minPressure
  return {
    met,
    explanation: met
      ? `Mach ${sample.mach.toFixed(2)} with throat pressure ${(sample.throatPressure / 1000).toFixed(1)} kPa. You are in the target speed regime without choking the venturi model.`
      : sample.mach < target.minMach
        ? `Mach is only ${sample.mach.toFixed(2)}. Increase airspeed toward Mach ${target.minMach.toFixed(2)}.`
        : sample.mach > target.maxMach
          ? `Mach is ${sample.mach.toFixed(2)} — too fast. Ease off the airspeed to stay inside the target band.`
          : `Throat pressure is ${(sample.throatPressure / 1000).toFixed(1)} kPa, below the ${(target.minPressure / 1000).toFixed(0)} kPa minimum. Open the throat area ratio or reduce altitude.`,
  }
}

export function formatNumber(value: number, digits = 0) {
  return value.toLocaleString('en-US', {
    maximumFractionDigits: digits,
    minimumFractionDigits: digits,
  })
}
