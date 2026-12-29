import FlagCategory from "../FlagCategory/FlagCategory";
import { useEffect, useState } from "react";


function CommandBuilder({tool,generatedCommand,setGeneratedCommand}) {

    useEffect(() => {

        setGeneratedCommand(tool.binary);
    }, [tool.binary,setGeneratedCommand]);

    const categories = Object.entries(tool.categories);

    function toggleFlag(flag){

        const current = generatedCommand.trim();

        if (current.includes(flag.value)){
            const updated = current
                .replace(flag.value,"")
                .replace(/\s+/g," ")
                .trim();

            setGeneratedCommand(updated);
        }

        else{
            setGeneratedCommand(
                `${current} ${flag.value}`.trim()
            );
        }
    }

    const [tooltip,setTooltip] = useState(null);

    function showTooltip(flag,event){
        setTooltip({
            text: flag.description,
            x:event.clientX,
            y:event.clientY
        });
    }

    function hideTooltip() {
        setTooltip(null);
    }

    return (
        <section className="cmd-builder">
            <div className="cmd-row">

                <div className="cmd-label">
                    Generated Command
                </div>

                <textarea className="cmd-box"
                    value={generatedCommand}
                    onChange={(e) => setGeneratedCommand(e.target.value)}
                    spellCheck="false"
                />

            </div>

            <section className="flag-grid">

                    {categories.map(([categoryKey,categoryData]) =>{
                        const categoryFlags = Object.entries(tool.flags)
                            .filter(([,flagData]) =>
                            flagData.category === categoryKey
                        )
                        .map(([flagName,flagData]) => ({
                            name: flagName,
                            ...flagData
                        }));

                        return(
                            <FlagCategory
                                key={categoryKey}
                                category={categoryData.label}
                                flags={categoryFlags}
                                onFlagClick={toggleFlag}
                                onFlagHover={showTooltip}
                                onFlagLeave={hideTooltip}
                            />
                        );

                    })}

            </section>
            {tooltip && (
                <div
                    className="floating-tooltip"
                    style={{
                        left: tooltip.x + 15,
                        top: tooltip.y + 15
                    }}
                >
                    {tooltip.text}
                </div>
            )}
        </section>
    );
}

export default CommandBuilder;
