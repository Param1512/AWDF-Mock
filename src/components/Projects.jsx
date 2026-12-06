import { useEffect, useState } from 'react'
import ErrorMessage from './ErrorMessage.jsx'
import Spinner from './Spinner.jsx'

const reposUrl = 'https://api.github.com/users/octocat/repos'

export default function Projects() {
  const [repositories, setRepositories] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [attempt, setAttempt] = useState(0)
  const [search, setSearch] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    const { signal } = controller

    async function loadRepositories() {
      try {
        const response = await fetch(reposUrl, { signal })
        if (!response.ok) {
          throw new Error(`GitHub returned HTTP ${response.status}.`)
        }

        const data = await response.json()
        if (!signal.aborted) setRepositories(data)
      } catch (requestError) {
        if (!signal.aborted) setError(`Could not load repositories. ${requestError.message}`)
      } finally {
        if (!signal.aborted) setLoading(false)
      }
    }

    loadRepositories()
    return () => controller.abort()
  }, [attempt])

  function retry() {
    setError(null)
    setLoading(true)
    setAttempt((previousAttempt) => previousAttempt + 1)
  }

  const query = search.trim().toLowerCase()
  const matches = repositories.filter(({ name }) => name.toLowerCase().includes(query))

  return (
    <section>
      <h2>Projects</h2>
      {loading && <Spinner />}
      {error && <ErrorMessage message={error} onRetry={retry} />}
      {!loading && !error && (
        <>
          <label htmlFor="repository-search">Search repositories</label>
          <input id="repository-search" type="search" value={search} onChange={(event) => setSearch(event.target.value)} />
          {repositories.length === 0 && <p role="status">No repositories found.</p>}
          {repositories.length > 0 && matches.length === 0 && <p role="status">No repositories match your search.</p>}
          {matches.length > 0 && (
            <ul className="repository-list">
              {matches.map(({ id, name, html_url, stargazers_count }) => (
                <li key={id}>
                  <a href={html_url}>{name}</a> · {stargazers_count} {stargazers_count === 1 ? 'star' : 'stars'}
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </section>
  )
}
