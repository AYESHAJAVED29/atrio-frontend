// Original Atrio logo mark. Colour comes from theme.css (--color-brand)
// through currentColor, so a theme change recolours the logo everywhere.
export default function Logo({ width = 32, height = 26 }) {
  return (
    <span className="atrio-logo" style={{ color: 'var(--color-brand)', display: 'inline-flex' }}>
      <svg width={width} height={height} viewBox="0 0 29 24" fill="none" aria-hidden="true">
        <path d="Logo mark" fill="currentColor" />
        <path d="Vector" fill="currentColor" />
        <path d="M11.0957 1.91304C11.6 1.03044 12.3565 0.652174 13.3652 0.652174H16.5174C17.5261 0.652174 18.0304 1.53478 17.5261 2.41739L6.93478 21.7087C6.43044 22.5913 5.67391 22.9696 4.66522 22.9696H1.51304C0.504349 22.9696 7.15256e-07 22.087 0.504349 21.2043L11.0957 1.91304Z" fill="currentColor" />
        <path d="Vector_2" fill="currentColor" />
        <path d="M17.1478 6.57826C17.6522 5.69565 18.6609 5.69565 19.1652 6.57826L27.2348 21.2043C27.7391 22.087 27.2348 22.9696 26.2261 22.9696H23.0739C22.0652 22.9696 21.3087 22.5913 20.8043 21.7087L15.6348 12.8826C15.1304 12 15.1304 10.8652 15.6348 9.98261L17.1478 6.57826Z" fill="currentColor" />
        <path d="Vector_3" fill="currentColor" />
        <path d="M13.9957 13.387C14.6261 13.387 16.8957 16.5391 16.8957 18.5565C16.8957 20.1957 15.6348 21.2043 13.9957 21.2043C12.3565 21.2043 11.0957 20.1957 11.0957 18.5565C11.0957 16.5391 13.3652 13.387 13.9957 13.387Z" fill="currentColor" />
      </svg>
      <span>Atrio</span>
    </span>
  );
}
