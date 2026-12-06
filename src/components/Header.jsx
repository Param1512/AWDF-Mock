export default function Header({ name, themeColor }) {
  return (
    <header className="site-header" style={{ color: themeColor }}>
      <h1>{name}</h1>
    </header>
  )
}
