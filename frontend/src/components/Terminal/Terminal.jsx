import { useEffect, useState } from "react";

function Terminal({cmd,output}) {

    const [animatedOutput,setAnimatedOutput] = useState("");

    useEffect(() => {
        if(!output){
            setAnimatedOutput("");
            return;
        }

        const lines = output.split("\n")

        let current = "";

        let index = 0;

        const speed = lines.length>50 ? 20 : 80;

        const interval = setInterval(() => {
            if (index >= lines.length){
                clearInterval(interval);
                return;
            }

            current+=lines[index] + "\n";
            setAnimatedOutput(current);
            index++;
        }, speed);

        return () => clearInterval(interval);
    }, [output]);

    return (
        <section className="terminal">

            <h3 className="terminal-header">
                &gt;_ {cmd}
            </h3>


            {output && (
                <pre className="output">
                    {animatedOutput}

                    <span className="terminal-cursor">
                        █
                    </span>
                </pre>
            )}

        </section>
    );
}

export default Terminal;
