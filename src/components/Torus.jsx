import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

export default function Torus() {
  const ref = useRef();
  useFrame(() => (ref.current.rotation.x += 0.01));
  return (
    <mesh ref={ref} position={[-2, 1, 0]} castShadow>
      <torusGeometry args={[0.7, 0.3, 16, 100]} />
      <meshStandardMaterial color="yellow" />
    </mesh>
  );
}
