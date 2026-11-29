export default function Nav({ title = false, page = ""}) {
    return <nav className="h-18 sm:h-22 duration-200">
        <div className="mr-auto flex items-center h-full">
            <img id="menu-logo" src="/assets/popn-logo-small.svg" alt="Pocket Pneuma logo." />
            { title && <h4 className="ml-2 font-bold text-gold-1 text-base/6">Pocket<br/>Pneuma</h4> }
        </div>
        <a href="/" className={`mx-3 sm:mx-5 ${(page == "") && "active"}`}>Home</a>
        <a href="/listen" className={`mx-3 sm:mx-5 ${(page == "listen") && "active"}`}>Listen</a>
    </nav>
}