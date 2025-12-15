import {useState} from 'react';

export default function BoxPositionSelector({position, selected, onClick}) {
  const [hover, setHover] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: 140,
        height: 70,
        border: `3px solid ${selected ? '#4b57d6' : '#ccc'}`,
        borderRadius: 10,
        position: 'relative',
        opacity: hover || selected ? 1 : 0.3,
        cursor: 'pointer',
        transition: '0.15s ease'
      }}
    >
      <div style={getPositionStyle(position)} />
    </div>
  );
}
function getPositionStyle(position) {
  const base = {
    width: 60,
    height: 30,
    background: '#4b57d6',
    position: 'absolute'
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
