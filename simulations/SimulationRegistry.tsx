
import React from 'react';
import { EarthRotation } from './EarthRotation';

interface SimulationRegistryProps {
  simulationId: string;
}

export const SimulationRegistry: React.FC<SimulationRegistryProps> = ({ simulationId }) => {
  switch (simulationId) {
    case 'SIM_EARTH_ROTATION':
      return <EarthRotation />;
    default:
      return (
        <div className="flex items-center justify-center h-64 bg-gray-100 rounded-3xl border-2 border-dashed border-gray-300 text-gray-400">
            <p>Simulation Module Not Found</p>
        </div>
      );
  }
};
