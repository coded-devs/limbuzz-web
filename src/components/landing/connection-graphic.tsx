export function ConnectionGraphic() {
  return (
    <svg
      className="connection-graphic"
      viewBox="0 0 640 240"
      role="img"
      aria-labelledby="connection-title connection-description"
    >
      <title id="connection-title">You and your chosen people</title>
      <desc id="connection-description">
        An abstract path connects one person to a small circle of contacts. This
        illustrates human connection, not a live network or delivery result.
      </desc>
      <g fill="none" stroke="#d4e3ee" strokeWidth="1">
        <path d="M54 145H586M54 161H586M54 177H586" />
        <circle cx="492" cy="96" r="83" />
        <circle cx="492" cy="96" r="65" />
      </g>
      <g fill="none" strokeLinecap="round">
        <path
          className="connection-path"
          d="M68 161H194C290 161 265 65 363 65H456"
          stroke="#2196f3"
          strokeWidth="9"
        />
        <path
          className="connection-path path-last"
          d="M68 177H205C301 177 282 112 379 112H535"
          stroke="#061a33"
          strokeWidth="3"
        />
        <path
          d="M68 145H180C272 145 248 42 346 42H484"
          stroke="#38bdf8"
          strokeWidth="1.5"
        />
      </g>
      <g fill="#f8fafc" stroke="#061a33" strokeWidth="1.5">
        <circle cx="68" cy="161" r="17" />
        <circle cx="456" cy="65" r="19" />
        <circle cx="535" cy="112" r="14" />
        <circle cx="484" cy="42" r="7" />
      </g>
      <circle cx="68" cy="161" r="5" fill="#061a33" />
      <circle cx="456" cy="65" r="5" fill="#2196f3" />
      <g className="connection-label" fill="#061a33">
        <text x="68" y="218" textAnchor="middle">
          You
        </text>
        <text x="492" y="218" textAnchor="middle">
          Your chosen people
        </text>
      </g>
    </svg>
  );
}
