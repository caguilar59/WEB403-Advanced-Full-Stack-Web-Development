function Navbar (){
    const scrollToSection = (event) => {
        const hash = event.currentTarget.getAttribute("href");
        const section = hash && document.querySelector(hash);
        if (!section) return;

        event.preventDefault();
        const menu = document.getElementById("navbarMenu");
        const scroll = () => {
            window.history.replaceState(null, "", hash);
            section.scrollIntoView({ behavior: "smooth", block: "start" });
        };

        if (menu?.classList.contains("show")) {
            menu.addEventListener("hidden.bs.offcanvas", scroll, { once: true });
        } else {
            scroll();
        }
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark portfolio-navbar sticky-top">
            <div className="container">

                {/* Navbar Brand */}
                <a className="navbar-brand" href="#home" aria-label="Chris Aguilar home">C.A.</a>

                {/* Mobile Menu Button */}
                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#navbarMenu"
                    aria-controls="navbarMenu"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* Navigation Drawer */}
                <div
                    className="offcanvas-lg offcanvas-end portfolio-navbar-menu"
                    tabIndex="-1"
                    id="navbarMenu"
                    aria-labelledby="navbarMenuLabel"
                >

                    <div className="offcanvas-header">

                        <h5
                            className="offcanvas-title"
                            id="navbarMenuLabel"
                        >
                            Navigation
                        </h5>

                        <button
                            type="button"
                            className="btn-close btn-close-white"
                            data-bs-dismiss="offcanvas"
                            aria-label="Close"
                        ></button>

                    </div>

                    <div className="offcanvas-body">

                        <div className="navbar-nav mx-auto">
                            <a className="nav-link" href="#about" data-bs-dismiss="offcanvas" onClick={scrollToSection}>
                                About
                            </a>

                            <a className="nav-link" href="#projects" data-bs-dismiss="offcanvas" onClick={scrollToSection}>
                                Projects
                            </a>

                            <a className="nav-link" href="#contact" data-bs-dismiss="offcanvas" onClick={scrollToSection}>
                                Contact
                            </a>

                        </div>

                    </div>

                </div>

            </div>
        </nav>
    )
}

export default Navbar;
