import { useMemo } from 'react'
import {
  buildDahonSvgScene,
  DARK_GALLERY_PALETTE,
  LIGHT_EDITORIAL_PALETTE,
  LIGHT_MONO_PALETTE,
  type DahonPalette,
  type DahonPose,
  type DahonProjectedScene,
} from '../lib/dahon25d'

export type BikeVisualStyle = 'editorial' | 'mono' | 'skeleton'

interface DahonBikeSvgProps {
  pose: DahonPose
  theme?: 'light' | 'dark'
  visualStyle?: BikeVisualStyle
  headlightOn?: boolean
  /** Optional vertical pitch nudge for the warm headlight beam (-0.5..0.5) */
  beamPitch?: number
  /** Show subtle ground sketch line directly beneath tires */
  showGroundLine?: boolean
  className?: string
  ariaLabel?: string
  onSceneComputed?: (scene: DahonProjectedScene) => void
}

export function DahonBikeSvg({
  pose,
  theme = 'light',
  visualStyle = 'editorial',
  headlightOn = true,
  beamPitch = 0.04,
  showGroundLine = true,
  className = '',
  ariaLabel = '纯矢量简笔画大行 P10 折叠自行车',
}: DahonBikeSvgProps) {
  const palette: DahonPalette = useMemo(() => {
    const base =
      theme === 'dark'
        ? DARK_GALLERY_PALETTE
        : visualStyle === 'mono'
          ? LIGHT_MONO_PALETTE
          : LIGHT_EDITORIAL_PALETTE
    return visualStyle === 'skeleton' ? { ...base, wireframe: true } : base
  }, [theme, visualStyle])

  const scene = useMemo(
    () => buildDahonSvgScene(pose, palette),
    [pose.yawDeg, pose.pitchDeg, pose.steerDeg, pose.foldProgress, pose.wheelSpinDeg, palette],
  )

  const hl = scene.headlight
  const showBeam = headlightOn && hl.facingCamera > -0.25

  // Compute warm vector headlight beam cone directly from the 3D projected headlight lens!
  const beamAngle = Math.atan2(hl.aimY + beamPitch * 0.55, hl.aimX)
  const cosA = Math.cos(beamAngle)
  const sinA = Math.sin(beamAngle)
  const perpX = -sinA
  const perpY = cosA

  const sideStrength = Math.min(1, hl.sideFactor * 1.15)
  const frontStrength = Math.max(0, hl.facingCamera) * Math.max(0, 1 - hl.sideFactor * 0.85)
  const beamLen = 95 + sideStrength * 145
  const nearHalfW = 5.5
  const farHalfW = 40 + sideStrength * 34

  const startX = hl.x + cosA * 3
  const startY = hl.y + sinA * 3
  const endX = hl.x + cosA * beamLen
  const endY = hl.y + sinA * beamLen

  const p1x = startX + perpX * nearHalfW
  const p1y = startY + perpY * nearHalfW
  const p2x = endX + perpX * farHalfW
  const p2y = endY + perpY * farHalfW
  const p3x = endX - perpX * farHalfW
  const p3y = endY - perpY * farHalfW
  const p4x = startX - perpX * nearHalfW
  const p4y = startY - perpY * nearHalfW

  // Delicate Japanese ink-sketch light ray hairlines
  const rayLen = beamLen * 0.56
  const ray1x = hl.x + Math.cos(beamAngle - 0.14) * rayLen
  const ray1y = hl.y + Math.sin(beamAngle - 0.14) * rayLen
  const ray2x = hl.x + Math.cos(beamAngle + 0.14) * rayLen
  const ray2y = hl.y + Math.sin(beamAngle + 0.14) * rayLen

  const gradId = `dahon-beam-${theme}-${visualStyle}`
  const haloId = `dahon-halo-${theme}-${visualStyle}`
  const blurId = `dahon-blur-${theme}-${visualStyle}`

  return (
    <svg
      viewBox="0 0 400 360"
      className={`overflow-visible select-none ${className}`}
      role="img"
      aria-label={ariaLabel}
    >
      <defs>
        <linearGradient
          id={gradId}
          gradientUnits="userSpaceOnUse"
          x1={startX}
          y1={startY}
          x2={endX}
          y2={endY}
        >
          <stop
            offset="0%"
            stopColor="#FFC94D"
            stopOpacity={theme === 'dark' ? 0.52 : 0.44}
          />
          <stop
            offset="38%"
            stopColor="#FFDD82"
            stopOpacity={theme === 'dark' ? 0.24 : 0.2}
          />
          <stop
            offset="75%"
            stopColor="#FFEBB8"
            stopOpacity={theme === 'dark' ? 0.08 : 0.06}
          />
          <stop offset="100%" stopColor="#FFF5D6" stopOpacity="0" />
        </linearGradient>

        <radialGradient id={haloId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDF4" stopOpacity="0.92" />
          <stop offset="35%" stopColor="#FFE17D" stopOpacity={theme === 'dark' ? 0.46 : 0.36} />
          <stop offset="72%" stopColor="#FFBC42" stopOpacity={theme === 'dark' ? 0.16 : 0.11} />
          <stop offset="100%" stopColor="#FFBC42" stopOpacity="0" />
        </radialGradient>

        <filter id={blurId} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
      </defs>

      {/* Whisper-clean editorial ink baseline directly under the tires */}
      {showGroundLine && (
        <g opacity={theme === 'dark' ? 0.22 : 0.14}>
          <ellipse
            cx={200}
            cy={290}
            rx={118 - pose.foldProgress * 38}
            ry={4.5}
            fill={theme === 'dark' ? '#000000' : '#161618'}
          />
          <line
            x1={76 + pose.foldProgress * 35}
            y1={291}
            x2={324 - pose.foldProgress * 35}
            y2={291}
            stroke={palette.ink}
            strokeWidth={1.1}
            strokeLinecap="round"
            strokeDasharray="2 6"
          />
        </g>
      )}

      {/* Directional warm headlight cone with smooth 180ms optical fade */}
      {sideStrength > 0.12 && (
        <g
          style={{
            opacity: showBeam ? Math.min(1, sideStrength * 1.15) : 0,
            transition: 'opacity 180ms ease-out',
          }}
        >
          <polygon
            points={`${p1x},${p1y} ${p2x},${p2y} ${p3x},${p3y} ${p4x},${p4y}`}
            fill={`url(#${gradId})`}
            filter={`url(#${blurId})`}
          />
          <line
            x1={hl.x + cosA * 12}
            y1={hl.y + sinA * 12}
            x2={ray1x}
            y2={ray1y}
            stroke="#E69A28"
            strokeOpacity={theme === 'dark' ? 0.35 : 0.24}
            strokeWidth={1.1}
            strokeDasharray="3 5"
            strokeLinecap="round"
          />
          <line
            x1={hl.x + cosA * 12}
            y1={hl.y + sinA * 12}
            x2={ray2x}
            y2={ray2y}
            stroke="#E69A28"
            strokeOpacity={theme === 'dark' ? 0.35 : 0.24}
            strokeWidth={1.1}
            strokeDasharray="3 5"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Painter's-order sorted 2.5D projected pure-SVG Dahon P10 primitives */}
      <g strokeLinecap="round" strokeLinejoin="round">
        {scene.elements.map((el) => {
          if (el.kind === 'path') {
            return (
              <path
                key={el.id}
                d={el.d}
                fill={el.fill ?? 'none'}
                fillRule="evenodd"
                stroke={el.stroke ?? 'none'}
                strokeWidth={el.strokeWidth ?? 2}
                strokeOpacity={el.strokeOpacity ?? 1}
              />
            )
          }
          if (el.kind === 'line') {
            return (
              <line
                key={el.id}
                x1={el.x1}
                y1={el.y1}
                x2={el.x2}
                y2={el.y2}
                stroke={el.stroke}
                strokeWidth={el.strokeWidth ?? 1.5}
                strokeDasharray={el.strokeDasharray}
              />
            )
          }
          if (el.kind === 'circle') {
            return (
              <circle
                key={el.id}
                cx={el.cx}
                cy={el.cy}
                r={el.r}
                fill={el.fill ?? 'none'}
                stroke={el.stroke ?? 'none'}
                strokeWidth={el.strokeWidth ?? 1.5}
              />
            )
          }
          return null
        })}
      </g>

      {/* Warm round headlight lens glow bloom */}
      <g
        className="pointer-events-none"
        style={{
          opacity: showBeam ? 1 : 0,
          transition: 'opacity 180ms ease-out',
        }}
      >
        <circle
          cx={hl.x}
          cy={hl.y}
          r={16 + frontStrength * 18}
          fill={`url(#${haloId})`}
          opacity={0.72 + frontStrength * 0.25}
        />
        <circle cx={hl.x} cy={hl.y} r={4.2 + frontStrength * 1.6} fill={palette.lensCore} opacity={0.9} />
      </g>

      {/* Optional skeleton/hinge kinematics overlay for Vector Workshop */}
      {visualStyle === 'skeleton' && (
        <g className="pointer-events-none">
          {[
            { pt: scene.joints.hinge, label: '主梁折叠扣' },
            { pt: scene.joints.stemJoint, label: '立管铰链' },
            { pt: scene.joints.seatClamp, label: '座管夹' },
            { pt: scene.joints.frontHub, label: '前花鼓' },
            { pt: scene.joints.rearHub, label: '后花鼓' },
          ].map(({ pt, label }) => (
            <g key={label}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r={5.5}
                fill="none"
                stroke="#FF6B1A"
                strokeWidth={1.4}
                strokeDasharray="2 2"
              />
              <circle cx={pt.x} cy={pt.y} r={2.2} fill="#FF6B1A" />
              <text
                x={pt.x + 8}
                y={pt.y - 6}
                fontSize="9"
                fontFamily="JetBrains Mono, monospace"
                fill="#FF6B1A"
              >
                {label}
              </text>
            </g>
          ))}
        </g>
      )}
    </svg>
  )
}
