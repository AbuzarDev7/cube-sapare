import { Canvas } from "@react-three/fiber";
import Cube from "./components/Cube";
import Sphere from "./components/Sphere";
import Torus from "./components/Torus";
import HoverCube from "./components/HoverCube";
import Ground from "./components/Ground";
import { OrbitControls } from "@react-three/drei";

export default function App() {
  return (
    <Canvas shadows camera={{ position: [5, 4, 11], fov: 50 }}>
      <ambientLight intensity={0.3} />
      <directionalLight position={[7, 10, 5]} intensity={1} castShadow />
      
      <Cube />
      <Sphere />
      <Torus />
      <HoverCube />
      <Ground />
      
    </Canvas>
  );
}
