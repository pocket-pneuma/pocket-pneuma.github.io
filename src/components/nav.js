export default function Nav({ title = false, page = ""}) {
    return <nav>
        <div className="mr-auto flex items-center h-full">
            <img id="menu-logo" src="/assets/popn-logo-small.svg" alt="Pocket Pneuma logo." />
            { title && <h3 className="ml-2 text-gold-1 text-base/6">Pocket<br/>Pneuma</h3> }
        </div>
        <a href="/" className={(page == "") && "active"}>Home</a>
        <a href="/listen" className={(page == "listen") && "active"}>Listen</a>
    </nav>
}