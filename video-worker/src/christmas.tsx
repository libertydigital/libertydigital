import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";

type Props = {
  backgroundFile?: string;
  logoFile?: string;
};

const GOLD = "#E5A923";
const NAVY = "#050E1D";

const burstOrigins = [\n  [18, 24], [78, 20], [50, 14], [26, 52],\n  [82, 48], [50, 38], [12, 72], [88, 70],\n] as const;\n\nconst particles = Array.from({ length: 8 }, (_, burst) =>
  Array.from({ length: 42 }, (_, particle) => ({
    angle: (particle / 42) * Math.PI * 2 + burst * 0.37,
    distance: 220 + ((particle * 17 + burst * 23) % 330),
    size: 2 + ((particle + burst) % 4),
    delay: burst * 4 + (particle % 7) * 2,
    color: (particle + burst) % 4 === 0 ? "#FFF4D6" : GOLD,
  })),
);

const Fireworks: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {particles.flatMap((burst, burstIndex) =>
        burst.map((particle, index) => {
          const progress = interpolate(
            frame - particle.delay,
            [0, 52],
            [0, 1],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          const radians = particle.angle;
          const x = Math.cos(radians) * particle.distance * progress;
          const y = Math.sin(radians) * particle.distance * progress;
          const opacity = 1 - progress;

          return (
            <div
              key={`${burstIndex}-${index}`}
              style={{
                position: "absolute",
                left: "50%",
                top: "43%",
                width: particle.size,
                height: particle.size,
                borderRadius: "50%",
                backgroundColor: particle.color,
                boxShadow: `0 0 16px ${particle.color}`,
                transform: `translate(${x}px, ${y}px)`,
                opacity,
              }}
            />
          );
        }),
      )}
    </AbsoluteFill>
  );
};

export const LibertyChristmas: React.FC<Props> = ({
  backgroundFile = "liberty-christmas-team.jpg",
  logoFile = "liberty-logo-light.png",
}) => {
  const frame = useCurrentFrame();

  // Fireworks introduce the scene. The office image then fades in over them.
  const fireworksOpacity = interpolate(frame, [42, 66], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const imageFadeIn = interpolate(frame, [42, 72], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // The image fully disappears before the standalone logo is revealed.
  const imageFadeOut = interpolate(frame, [184, 211], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const logoOpacity = interpolate(frame, [198, 225], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const imageOpacity = imageFadeIn * imageFadeOut;
  const imageScale = interpolate(frame, [42, 211], [1.015, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: NAVY,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill style={{ opacity: imageOpacity }}>
        <Img
          src={staticFile(backgroundFile)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            filter: "blur(34px) brightness(0.28)",
            scale: 1.12,
          }}
        />
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            padding: 34,
          }}
        >
          <Img
            src={staticFile(backgroundFile)}
            style={{
              width: "100%",
              height: "auto",
              maxHeight: "72%",
              objectFit: "contain",
              scale: imageScale,
              boxShadow: "0 22px 80px rgba(0,0,0,0.42)",
            }}
          />
        </AbsoluteFill>
      </AbsoluteFill>

      <AbsoluteFill style={{ opacity: fireworksOpacity }}>
        <Fireworks />
      </AbsoluteFill>

      {/* This is deliberately the only visible element in the final beat. */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          opacity: logoOpacity,
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 620,
            height: 420,
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse, rgba(229,169,35,0.18) 0%, rgba(229,169,35,0) 72%)",
            filter: "blur(30px)",
          }}
        />
        <Img
          src={staticFile(logoFile)}
          style={{
            width: 590,
            maxHeight: 300,
            objectFit: "contain",
            filter: "drop-shadow(0 8px 28px rgba(0,0,0,0.28))",
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
