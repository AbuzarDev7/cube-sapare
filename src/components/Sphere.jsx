export default function Sphere() {
  return (
    <mesh position={[2, 1, 0]} castShadow>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial color="hotpink" metalness={0.6} roughness={0.2} />
    </mesh>
  );
}
