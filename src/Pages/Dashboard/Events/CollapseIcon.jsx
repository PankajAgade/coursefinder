export default function CollapseIcon({ 
  size = 24, 
  strokeColor = "#939393", 
  circleStroke = "#EBEBEB",
  circleFill = "white" 
}) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      style={{ cursor: 'pointer' }}
    >
      <circle 
        cx="12" 
        cy="12" 
        r="11.5" 
        fill={circleFill} 
        stroke={circleStroke}
      />
      <path 
        d="M14 8L10 12L14 16" 
        stroke={strokeColor} 
        strokeWidth="1.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
    </svg>
  );
}