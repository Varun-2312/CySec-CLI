function FlagPill({flag,onClick,onHover,onLeave}) {

    return (

        <button
            className="flag-pill"
            onClick={() => onClick(flag)}
            onMouseEnter={e =>
                onHover(flag,e)
            }
            onMouseLeave={onLeave}
        >
            {flag.name}
        </button>

    );
}

export default FlagPill;
