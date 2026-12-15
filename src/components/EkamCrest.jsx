import React from 'react';

export default function EkamCrest({ className = '', size = 32 }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 1.32)}
      viewBox="0 0 120 158"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Top Kalash Finial */}
      <path
        d="M60 4C62.5 9.5 66 13.5 66 17.5C66 20.8 63.3 23 60 23C56.7 23 54 20.8 54 17.5C54 13.5 57.5 9.5 60 4Z"
        fill="currentColor"
      />
      <path
        d="M49 23.5C52.5 21.5 56.5 24 60 24C63.5 24 67.5 21.5 71 23.5C68.5 27.5 64 28.5 60 28.5C56 28.5 51.5 27.5 49 23.5Z"
        fill="currentColor"
      />
      <rect x="46" y="30" width="28" height="3.2" rx="1.6" fill="currentColor" />

      {/* Outer Ornate Botanical Medallion */}
      <path
        d="M60 35C73 35 84 44 92 56C99.5 67.5 103 82 99 95.5C94.5 110.5 78.5 121 60 121C41.5 121 25.5 110.5 21 95.5C17 82 20.5 67.5 28 56C36 44 47 35 60 35Z"
        stroke="currentColor"
        strokeWidth="2.8"
      />
      <path
        d="M60 41.5C70.5 41.5 79.5 49 86 59C92 68.5 95 80.5 91.5 91.5C87.8 103.5 75 113 60 113C45 113 32.2 103.5 28.5 91.5C25 80.5 28 68.5 34 59C40.5 49 49.5 41.5 60 41.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeDasharray="2.5 2.5"
      />

      {/* Central Floral Rosette */}
      <circle cx="60" cy="76" r="4.2" fill="currentColor" />
      <path
        d="M60 61C63 65.5 63 70 60 71.5C57 70 57 65.5 60 61Z"
        fill="currentColor"
      />
      <path
        d="M60 91C63 86.5 63 82 60 80.5C57 82 57 86.5 60 91Z"
        fill="currentColor"
      />
      <path
        d="M45 76C49.5 73 54 73 55.5 76C54 79 49.5 79 45 76Z"
        fill="currentColor"
      />
      <path
        d="M75 76C70.5 73 66 73 64.5 76C66 79 70.5 79 75 76Z"
        fill="currentColor"
      />
      <path
        d="M49.5 65.5C54 67.5 56.8 70.5 56.8 72.8C54.5 72.8 51.5 70 49.5 65.5Z"
        fill="currentColor"
      />
      <path
        d="M70.5 65.5C68.5 70 65.5 72.8 63.2 72.8C63.2 70.5 66 67.5 70.5 65.5Z"
        fill="currentColor"
      />
      <path
        d="M49.5 86.5C51.5 82 54.5 79.2 56.8 79.2C56.8 81.5 54 84.5 49.5 86.5Z"
        fill="currentColor"
      />
      <path
        d="M70.5 86.5C66 84.5 63.2 81.5 63.2 79.2C65.5 79.2 68.5 82 70.5 86.5Z"
        fill="currentColor"
      />

      {/* Symmetric Vine Scrolls & Foliage */}
      <path
        d="M60 47C52 51 44 59 38 69C33.5 76.5 34 88 41 96C46.5 102 53.5 105 60 105"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M60 47C68 51 76 59 82 69C86.5 76.5 86 88 79 96C73.5 102 66.5 105 60 105"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M45 56C41 53 38 56 39.5 61C43.5 61.5 46 59 45 56Z"
        fill="currentColor"
      />
      <path
        d="M75 56C79 53 82 56 80.5 61C76.5 61.5 74 59 75 56Z"
        fill="currentColor"
      />
      <path
        d="M40 94C35 95 35 100 40 102C43.5 100.5 43.5 96 40 94Z"
        fill="currentColor"
      />
      <path
        d="M80 94C85 95 85 100 80 102C76.5 100.5 76.5 96 80 94Z"
        fill="currentColor"
      />
      <circle cx="60" cy="53" r="2.6" fill="currentColor" />
      <circle cx="60" cy="99" r="2.6" fill="currentColor" />

      {/* Lower Acanthus Floral Base */}
      <path
        d="M60 123C55 128 45 129 36 125C41 132 49 135 55 135C48 139 43 140 38 139C45 144 53 144 57.5 142L60 153L62.5 142C67 144 75 144 82 139C77 140 72 139 65 135C71 135 79 132 84 125C75 129 65 128 60 123Z"
        fill="currentColor"
      />
    </svg>
  );
}
