import {useState} from 'react';

export default function BoxPositionSelector({position = 'top-left'}) {
  const [hover, setHover] = useState(false);

  return (
    <div
      style={{
        width: 140,
        height: 70,
        border: '3px solid #4b57d6',
        borderRadius: 10,
        position: 'relative',
        opacity: hover ? 1 : 0.1,
        cursor: 'pointer',
        transition: '0.15s ease'
      }}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <div style={{...getPositionStyle(position)}} />
    </div>
  );
}

function getPositionStyle(position) {
  const base = {
    width: 60,
    height: 30,
    background: '#4b57d6',
    position: 'absolute',
    borderRadius: 0
  };

  switch (position) {
    case 'top-left':
      return {...base, top: 5, left: 5};
    case 'bottom-left':
      return {...base, bottom: 5, left: 5};
    case 'top-right':
      return {...base, top: 5, right: 5};
    case 'bottom-right':
      return {...base, bottom: 5, right: 5};
    default:
      return base;
  }
}
