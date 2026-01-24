'use client'

import { Html } from "@react-three/drei";


const Loader = () => {
  return (
    <Html>
      <div className="absolute top-0 left-0 w0full h-full justify-center items-center">
        <div>
          Loading...
        </div>
      </div>
    </Html>
  );
}

export default Loader;