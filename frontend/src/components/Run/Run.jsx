import { runTool } from "../../api/api";

function Run({tool,generatedCommand,setFinalCommand,setTerminalOutput}){
    async function handleRun(){
        try{
            const result = await runTool(
                tool.binary,
                generatedCommand
            );

            setFinalCommand(generatedCommand);
            setTerminalOutput(result.stdout || result.stderr);
        }

        catch(error){
            setTerminalOutput(error.message);
        }
    }

    return(
        <div className="run-wrapper">
            <button className="build-run-btn" disabled onClick={handleRun}>
                Execution disabled
            </button>
        </div>
    );
}

export default Run;
