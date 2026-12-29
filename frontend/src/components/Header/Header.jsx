// Learning modes are intentionally disabled pending future implementation.
// import ModeSelector from "../ModeSelector/ModeSelector.jsx";

function Header() {
    return (

        <header className="header">

            {/* <ModeSelector /> */}

            <h1 className="header-title">
                CySec CLI Learning Platform
            </h1>

            <span className="header-logo" aria-hidden="true">&gt;_</span>
        </header>
    );
}

export default Header;
