/** Circular center logo for QR codes (matches site header branding). */
const QR_CENTER_LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <circle cx="50" cy="50" r="48" fill="#ffffff"/>
  <circle cx="50" cy="50" r="38" fill="#7828c8"/>
  <g transform="translate(50 50) scale(2.1) translate(-12 -12)" fill="none" stroke="#ffffff" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
    <path d="M3 7h6V3H3v4zm0 14h6v-4H3v4zm12 0h6v-4h-6v4zm0-14v4h6V3h-6zM9 9h6v6H9V9z"/>
  </g>
</svg>`;

export const QR_CENTER_LOGO = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(QR_CENTER_LOGO_SVG)}`;
