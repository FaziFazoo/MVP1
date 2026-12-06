import type { Unit } from '../types'

export const curriculum: Unit[] = [
  {
    id: 'unit-1',
    order: 1,
    title: 'Flight Fundamentals & The Atmosphere',
    subtitle: 'Forces, air, and the shape of a wing',
    description:
      'Build the physical intuition behind every aircraft: the four forces, a thinning atmosphere, and the angle that makes lift — until stall.',
    lessons: [
      {
        id: 'u1l1',
        code: '1.1',
        title: 'The Four Forces of Flight',
        subtitle: 'Lift, weight, thrust, and drag',
        icon: 'plane',
        cards: [
          {
            type: 'concept',
            id: 'u1l1-c1',
            title: 'Four forces, one balance',
            body: 'An aircraft in flight is a tug-of-war between four forces. Lift pushes up, weight pulls down, thrust pushes forward, and drag resists every metre of motion. In steady, level flight the forces cancel in pairs — the aircraft is balanced, not motionless.',
            formula: String.raw`\text{Steady level flight:}\qquad L = W \quad\text{and}\quad T = D`,
            formulaCaption:
              'No net force means no acceleration: altitude and speed stay constant.',
            diagram: 'fourForces',
            bullets: [
              'Lift acts upward, generated mostly by the wings.',
              'Weight acts downward through the centre of gravity.',
              'Thrust pushes forward; drag opposes the direction of travel.',
              'Climb, accelerate, or turn by deliberately unbalancing these forces.',
            ],
          },
          {
            type: 'choice',
            id: 'u1l1-c2',
            prompt:
              'A jet is cruising at a constant altitude and a constant speed. Which relationships must hold?',
            options: [
              { label: 'Lift = weight, and thrust = drag' },
              { label: 'Lift is greater than weight' },
              { label: 'Thrust is greater than drag' },
              { label: 'Weight equals thrust' },
            ],
            correctIndex: 0,
            explanation:
              'Constant altitude means vertical forces are balanced (L = W). Constant speed means horizontal forces are balanced (T = D).',
          },
          {
            type: 'simulator',
            id: 'u1l1-c3',
            variant: 'airfoil',
            title: 'Airfoil & Lift Lab',
            description:
              'Change the wing angle and airspeed. Watch the lift curve, the force arrows, and the stall boundary respond in real time.',
            targetLabel:
              'Generate at least 12,000 N of lift without stalling the wing.',
            hint: 'You will need both a useful angle of attack and enough airspeed. Stay at or below 15°.',
            target: {
              kind: 'lift',
              minLift: 12000,
              requireNoStall: true,
            },
          },
          {
            type: 'choice',
            id: 'u1l1-c4',
            prompt:
              'In steady, level flight, which force does thrust directly oppose?',
            options: [
              { label: 'Lift' },
              { label: 'Weight' },
              { label: 'Drag' },
              { label: 'Dynamic pressure' },
            ],
            correctIndex: 2,
            explanation:
              'Thrust and drag are the horizontal pair. If thrust exceeds drag, the aircraft accelerates; if drag exceeds thrust, it decelerates.',
          },
        ],
      },
      {
        id: 'u1l2',
        code: '1.2',
        title: 'Standard Atmosphere & Altitude',
        subtitle: 'Why thin air changes everything',
        icon: 'wind',
        cards: [
          {
            type: 'concept',
            id: 'u1l2-c1',
            title: 'The air gets thinner as you climb',
            body: 'The standard atmosphere is a model of how temperature, pressure, and density change with altitude. In the lower atmosphere, temperature falls about 6.5 °C per kilometre. Pressure and density fall too, which means a wing must move faster — or fly at a higher lift coefficient — to produce the same lift.',
            formula: String.raw`q = \tfrac{1}{2}\rho V^2 \qquad p = \rho R T`,
            formulaCaption:
              'Dynamic pressure q is the pressure-like quantity the wing actually “feels”.',
            diagram: 'atmosphere',
            bullets: [
              'Sea-level density is about 1.225 kg/m³.',
              'At 10 km, density is roughly one third of sea level.',
              'Temperature, pressure, and density all decrease through the troposphere.',
              'True airspeed must increase with altitude to hold the same dynamic pressure.',
            ],
          },
          {
            type: 'choice',
            id: 'u1l2-c2',
            prompt:
              'At 10 km, air density is much lower than at sea level. At the same true airspeed, dynamic pressure is…',
            options: [
              { label: 'Higher, because the air is thinner' },
              { label: 'Lower, because density is lower' },
              { label: 'Exactly the same' },
              { label: 'Zero, because the air is too thin' },
            ],
            correctIndex: 1,
            explanation:
              'Dynamic pressure is q = ½ρV². If density ρ falls while V stays the same, q falls with it. That is why high-altitude aircraft need high true airspeeds.',
          },
          {
            type: 'simulator',
            id: 'u1l2-c3',
            variant: 'atmosphere',
            title: 'Atmosphere Explorer',
            description:
              'Climb through the standard atmosphere and adjust airspeed. The density, pressure, temperature, and dynamic pressure readouts update live.',
            targetLabel:
              'Fly above 8,000 m while keeping dynamic pressure at or above 4,000 Pa.',
            hint: 'Thin air means you must trade altitude for airspeed. Watch the q readout as you climb.',
            target: {
              kind: 'atmosphere',
              minAltitude: 8000,
              minQ: 4000,
            },
          },
          {
            type: 'choice',
            id: 'u1l2-c4',
            prompt:
              'If true airspeed doubles at a constant altitude, dynamic pressure increases by a factor of…',
            formula: String.raw`q = \tfrac{1}{2}\rho V^2`,
            options: [
              { label: '1.5×' },
              { label: '2×' },
              { label: '4×' },
              { label: '8×' },
            ],
            correctIndex: 2,
            explanation:
              'V is squared in q = ½ρV². Doubling V multiplies q by 2² = 4. This is why lift grows with the square of airspeed.',
          },
        ],
      },
      {
        id: 'u1l3',
        code: '1.3',
        title: 'Airfoil Anatomy & Angle of Attack',
        subtitle: 'Camber, chord, and the stall boundary',
        icon: 'airfoil',
        cards: [
          {
            type: 'concept',
            id: 'u1l3-c1',
            title: 'The shape that turns air',
            body: 'An airfoil is a wing cross-section. The chord line connects its leading edge to its trailing edge; camber describes how much the mean line curves. Angle of attack α is the angle between the chord line and the oncoming relative wind. Increase α and lift rises — until the airflow can no longer stay attached.',
            formula: String.raw`\alpha = \angle(\text{chord line},\ \text{relative wind})\qquad C_L = \frac{L}{qS}`,
            formulaCaption:
              'Lift coefficient C_L packages the wing shape and angle into one dimensionless number.',
            diagram: 'airfoil',
            bullets: [
              'Leading edge meets the relative wind first; trailing edge is where flow leaves.',
              'Camber helps produce lift even at α = 0°.',
              'More angle of attack means more lift, up to the critical angle.',
              'Past the critical angle the flow separates and the wing stalls.',
            ],
          },
          {
            type: 'choice',
            id: 'u1l3-c2',
            prompt:
              'Angle of attack is the angle between the chord line and which reference?',
            options: [
              { label: 'The horizon' },
              { label: 'The relative wind' },
              { label: 'The trailing edge' },
              { label: 'The vertical axis' },
            ],
            correctIndex: 1,
            explanation:
              'Angle of attack is measured between the chord line and the relative wind — the direction of the air as it meets the wing.',
          },
          {
            type: 'simulator',
            id: 'u1l3-c3',
            variant: 'airfoil',
            title: 'Stall Boundary Lab',
            description:
              'Explore the lift curve around the critical angle. The shaded region marks post-stall behaviour, where lift drops even as α keeps increasing.',
            targetLabel:
              'Reach a lift coefficient C_L of at least 1.40 without stalling.',
            hint: 'The pre-stall peak is at 15°. Aim just below it, then check C_L.',
            target: {
              kind: 'coefficient',
              minCL: 1.4,
              requireNoStall: true,
            },
          },
          {
            type: 'choice',
            id: 'u1l3-c4',
            prompt:
              'What happens immediately after a wing exceeds its critical angle of attack?',
            options: [
              { label: 'Lift rises faster than before' },
              { label: 'Drag disappears' },
              { label: 'Airflow separates and lift drops sharply' },
              { label: 'The wing becomes weightless' },
            ],
            correctIndex: 2,
            explanation:
              'Beyond the critical angle, the boundary layer separates from the upper surface. Lift drops and drag rises — that is a stall.',
          },
        ],
      },
    ],
  },
  {
    id: 'unit-2',
    order: 2,
    title: 'Aerodynamics & Speed Regimes',
    subtitle: 'Pressure, lift equations, and Mach',
    description:
      'Connect pressure and velocity, quantify lift and drag, then cross the sound barrier into the transonic and supersonic regimes.',
    lessons: [
      {
        id: 'u2l1',
        code: '2.1',
        title: 'Bernoulli’s Principle & Continuity',
        subtitle: 'Faster flow, lower static pressure',
        icon: 'gauge',
        cards: [
          {
            type: 'concept',
            id: 'u2l1-c1',
            title: 'Squeeze the flow, speed it up',
            body: 'In a steady, incompressible flow, the same mass of air must pass every cross-section each second. When a streamtube narrows, the air speeds up. In low-speed subsonic flow, that faster air carries more dynamic pressure and less static pressure.',
            formula: String.raw`A_1V_1 = A_2V_2 \qquad P_1 + \tfrac{1}{2}\rho V_1^2 = P_2 + \tfrac{1}{2}\rho V_2^2`,
            formulaCaption:
              'Continuity conserves mass; Bernoulli’s equation trades static pressure for dynamic pressure.',
            diagram: 'venturi',
            bullets: [
              'Continuity: mass flow is conserved, so a smaller area means a higher velocity.',
              'Bernoulli: along a streamline, total pressure stays constant in this low-speed model.',
              'A venturi throat is the classic demonstration: narrow section, fast flow, low pressure.',
              'This model is for subsonic, low-speed flow — not shock-dominated supersonic flow.',
            ],
          },
          {
            type: 'choice',
            id: 'u2l1-c2',
            prompt:
              'Air accelerates through the narrow throat of a venturi in subsonic flow. What happens to its static pressure?',
            options: [
              { label: 'It increases' },
              { label: 'It stays exactly the same' },
              { label: 'It decreases' },
              { label: 'It becomes zero' },
            ],
            correctIndex: 2,
            explanation:
              'Faster flow has greater dynamic pressure. In Bernoulli’s low-speed model, static pressure falls to keep the total pressure constant.',
          },
          {
            type: 'simulator',
            id: 'u2l1-c3',
            variant: 'venturi',
            title: 'Venturi & Mach Explorer',
            description:
              'Tune the throat area ratio, airspeed, and altitude. Streamline speed, static pressure, and Mach number respond live.',
            targetLabel:
              'Create a throat pressure drop of at least 18 kPa while staying at or below Mach 0.90.',
            hint: 'A tighter throat and a faster flow both increase the pressure drop — but Mach must stay under the limit.',
            target: {
              kind: 'pressureDrop',
              minDeltaP: 18000,
              maxMach: 0.9,
            },
          },
          {
            type: 'choice',
            id: 'u2l1-c4',
            prompt: 'The continuity equation A₁V₁ = A₂V₂ is a statement of…',
            options: [
              { label: 'Conservation of energy' },
              { label: 'Conservation of mass' },
              { label: 'Conservation of momentum' },
              { label: 'Conservation of lift' },
            ],
            correctIndex: 1,
            explanation:
              'Continuity says the mass flowing through each cross-section per second is the same. For incompressible flow, that becomes A₁V₁ = A₂V₂.',
          },
        ],
      },
      {
        id: 'u2l2',
        code: '2.2',
        title: 'Lift & Drag Equations',
        subtitle: 'Quantify forces and efficiency',
        icon: 'lift',
        cards: [
          {
            type: 'concept',
            id: 'u2l2-c1',
            title: 'The lift and drag equations',
            body: 'Lift and drag share the same ingredients: dynamic pressure q, wing area S, and a dimensionless coefficient. Lift coefficient C_L depends on shape and angle of attack; drag coefficient C_D includes parasite drag from shape and skin friction, plus induced drag created while making lift.',
            formula: String.raw`L = \tfrac{1}{2}\rho V^2 S\,C_L \qquad D = \tfrac{1}{2}\rho V^2 S\,C_D`,
            formulaCaption:
              'Double the airspeed and both forces want to become four times larger — coefficients then shift with angle and flow conditions.',
            diagram: 'liftDrag',
            bullets: [
              'Wing area S is a reference area, not necessarily the visible top surface.',
              'Parasitic drag rises with skin friction, form drag, and interference.',
              'Induced drag is the price of generating lift, especially at high C_L.',
              'L/D is a direct measure of aerodynamic efficiency.',
            ],
          },
          {
            type: 'choice',
            id: 'u2l2-c2',
            prompt:
              'At a fixed angle of attack and altitude, if airspeed doubles, lift becomes…',
            formula: String.raw`L = \tfrac{1}{2}\rho V^2 S C_L`,
            options: [
              { label: 'The same' },
              { label: 'Twice as large' },
              { label: 'Four times as large' },
              { label: 'Half as large' },
            ],
            correctIndex: 2,
            explanation:
              'Lift scales with V². Doubling airspeed multiplies lift by 4 (assuming C_L stays the same).',
          },
          {
            type: 'simulator',
            id: 'u2l2-c3',
            variant: 'airfoil',
            title: 'Lift & Drag Efficiency Lab',
            description:
              'Balance angle of attack and airspeed. Watch the live L/D ratio — the aerodynamic equivalent of kilometres per litre.',
            targetLabel:
              'Produce at least 15,000 N of lift with L/D of 12 or better, without stalling.',
            hint: 'High α adds lift but also drag. Try a moderate α and use airspeed for the remaining lift.',
            target: {
              kind: 'efficiency',
              minLift: 15000,
              minLD: 12,
              requireNoStall: true,
            },
          },
          {
            type: 'choice',
            id: 'u2l2-c4',
            prompt: 'Induced drag is primarily a consequence of…',
            options: [
              { label: 'Skin friction only' },
              { label: 'Generating lift, including wingtip vortices' },
              { label: 'Flying faster than Mach 1' },
              { label: 'The colour of the wing' },
            ],
            correctIndex: 1,
            explanation:
              'A wing generating lift creates a pressure difference and tip vortices. That downwash tilts the lift vector backward, producing induced drag. It is largest at high C_L and low speed.',
          },
        ],
      },
      {
        id: 'u2l3',
        code: '2.3',
        title: 'Speed of Sound & Mach Number',
        subtitle: 'Subsonic, transonic, supersonic',
        icon: 'rocket',
        cards: [
          {
            type: 'concept',
            id: 'u2l3-c1',
            title: 'Mach number: speed relative to sound',
            body: 'Sound travels through air at a speed that depends on temperature, not pressure. Mach number compares true airspeed to that local speed of sound. Below Mach 0.8 the flow is comfortably subsonic; around Mach 1 shock waves and compressibility dominate; above Mach 1.2 the aircraft is supersonic.',
            formula: String.raw`a = \sqrt{\gamma R T} \qquad M = \frac{V}{a}`,
            formulaCaption:
              'γ = 1.4 and R = 287 J/(kg·K) for air. Colder air means a lower speed of sound.',
            diagram: 'mach',
            bullets: [
              'M < 0.8: subsonic, where incompressible models often work well.',
              '0.8 < M < 1.2: transonic, with shock waves and mixed flow.',
              'M > 1.2: supersonic, where shock waves and wave drag matter.',
              'Mach is a ratio, not a fixed speed — it changes with temperature and altitude.',
            ],
          },
          {
            type: 'choice',
            id: 'u2l3-c2',
            prompt: 'An aircraft is flying at Mach 0.85. Which speed regime is it in?',
            options: [
              { label: 'Subsonic' },
              { label: 'Transonic' },
              { label: 'Supersonic' },
              { label: 'Hypersonic' },
            ],
            correctIndex: 1,
            explanation:
              'Mach 0.85 sits in the transonic band (roughly 0.8–1.2), where some airflow over the aircraft can locally exceed Mach 1.',
          },
          {
            type: 'simulator',
            id: 'u2l3-c3',
            variant: 'venturi',
            title: 'Mach Explorer',
            description:
              'Use airspeed, altitude, and throat area ratio to explore compressibility. The Mach readout and pressure gauge update live.',
            targetLabel:
              'Reach Mach 0.80 ± 0.02 while keeping throat static pressure at or above 75 kPa.',
            hint: 'At sea level, Mach 0.80 is about 272 m/s. Keep the throat open enough that static pressure stays high.',
            target: {
              kind: 'mach',
              minMach: 0.78,
              maxMach: 0.82,
              minPressure: 75000,
            },
          },
          {
            type: 'choice',
            id: 'u2l3-c4',
            prompt:
              'In the troposphere, as air temperature decreases with altitude, the speed of sound…',
            options: [
              { label: 'Increases' },
              { label: 'Decreases' },
              { label: 'Stays exactly the same' },
              { label: 'Depends only on pressure' },
            ],
            correctIndex: 1,
            explanation:
              'a = √(γRT). Temperature falls in the troposphere, so the local speed of sound falls with it. That is why the same true airspeed corresponds to a higher Mach number at altitude.',
          },
        ],
      },
    ],
  },
]

export const allLessons = curriculum.flatMap((unit) => unit.lessons)

export function getLesson(lessonId: string) {
  return allLessons.find((lesson) => lesson.id === lessonId)
}

export function getUnitForLesson(lessonId: string) {
  return curriculum.find((unit) =>
    unit.lessons.some((lesson) => lesson.id === lessonId),
  )
}

export function lessonIndex(lessonId: string) {
  return allLessons.findIndex((lesson) => lesson.id === lessonId)
}

export function nextLessonId(completedLessons: string[]) {
  return allLessons.find((lesson) => !completedLessons.includes(lesson.id))?.id
}

export function isLessonUnlocked(lessonId: string, completedLessons: string[]) {
  const index = lessonIndex(lessonId)
  if (index <= 0) return index === 0
  const previous = allLessons[index - 1]
  return completedLessons.includes(previous.id)
}

export function totalXpAvailable() {
  const exerciseXp = allLessons.reduce(
    (sum, lesson) =>
      sum +
      lesson.cards.filter((card) => card.type !== 'concept').length * 10,
    0,
  )
  return exerciseXp + allLessons.length * 20
}
