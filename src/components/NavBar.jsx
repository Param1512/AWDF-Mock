export default function NavBar({ sections, activeSection }) {
  return (
    <nav aria-label="Portfolio sections">
      {sections.map(({ id, label }) => (
        <a key={id} href={`#${id}`} aria-current={id === activeSection ? 'location' : undefined}>
          {label}
        </a>
      ))}
    </nav>
  )
}
