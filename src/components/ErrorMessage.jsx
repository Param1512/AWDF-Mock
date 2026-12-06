export default function ErrorMessage({ message, onRetry }) {
  return (
    <div>
      <p role="alert">{message}</p>
      <button type="button" onClick={onRetry}>Retry</button>
    </div>
  )
}
