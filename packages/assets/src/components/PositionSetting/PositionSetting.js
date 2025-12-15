import {useState} from 'react';
import BoxPositionSelector from '../BoxPositionSelector/BoxPositionSelector';

const POSITIONS = ['top-left', 'top-right', 'bottom-left', 'bottom-right'];

export default function PositionSetting({position, setSettings, debounceEdit}) {
  return (
    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 12}}>
      {POSITIONS.map(pos => (
        <BoxPositionSelector
          key={pos}
          position={pos}
          selected={position === pos}
          onClick={() => {
            setSettings(prev => ({...prev, position: pos}));
            debounceEdit({position: pos});
          }}
        />
      ))}
    </div>
  );
}
