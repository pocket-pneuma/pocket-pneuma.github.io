export default function Layout({ className, children }) {
  return (
    <div className={className + 'bg-teal-5'}>
      {children}
      <footer></footer>
    </div>
  )
}