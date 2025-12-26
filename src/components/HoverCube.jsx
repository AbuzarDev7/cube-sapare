import { useState } from "react";

export default function HoverCube() {
  const [hovered, setHovered] = useState(false);
  return (
    <mesh
      position={[0, 1, -3]}
      scale={hovered ? 1.5 : 1}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
      castShadow
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={hovered ? "green" : "blue"} />
    </mesh>
  );
}
