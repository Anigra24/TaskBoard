
function Loader({ message = 'Loading...', fullPage = false }) {
  return (
    <div className={`loader-container ${fullPage ? 'loader-full-page' : ''}`}>
      <div className="loader-spinner" />
      {message && <p>{message}</p>}
    </div>
  );
}

export default Loader;
