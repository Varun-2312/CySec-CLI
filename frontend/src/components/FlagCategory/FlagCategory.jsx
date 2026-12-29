import FlagPill from "../FlagPill/FlagPill";

function FlagCategory({category,flags,onFlagClick,onFlagHover,onFlagLeave}) {
    return (
        <section className="flag-category">

            <h3 className="flag-title">
                {category}
            </h3>

            <div className="flag-list">
                {flags.map((flag) => (
                        <FlagPill
                            key={flag.value}
                            flag={flag}
                            onClick={onFlagClick}
                            onHover={onFlagHover}
                            onLeave={onFlagLeave}
                        />
                ))}
            </div>

        </section>
    );
}

export default FlagCategory;
