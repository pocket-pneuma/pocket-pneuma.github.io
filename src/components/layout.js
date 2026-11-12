export default function Layout({ className, children }) {
  return (
    <div className={className}>
      <nav>
        <img id="menu-logo" src="/assets/popn-logo-small.svg" alt="Pocket Pneuma logo." className="mr-auto"/>
        <a href="/">Home</a>
        <a href="/listen">Listen</a>
      </nav>
      <main>{children}</main>
      <footer></footer>
    </div>
  )
}