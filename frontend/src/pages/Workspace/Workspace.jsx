import "./Workspace.css";

import Header from "../../components/Header/Header";
import CommandBuilder from "../../components/CommandBuilder/CommandBuilder";
import Sidebar from "../../components/Sidebar/Sidebar";
import ToolPanel from "../../components/ToolPanel/ToolPanel";
import LearningNotes from "../../components/LearningNotes/LearningNotes";
import Mentor from "../../components/Mentor/Mentor";
import Terminal from "../../components/Terminal/Terminal";
import Run from "../../components/Run/Run";
import { useState,useEffect, useRef } from "react";

import whoamiTool from "../../../../backend/tool_registry/whoami/metadata.json";
import unameTool from "../../../../backend/tool_registry/uname/metadata.json";
import ifconfigTool from "../../../../backend/tool_registry/ifconfig/metadata.json";
import manTool from "../../../../backend/tool_registry/man/metadata.json";
import pingTool from "../../../../backend/tool_registry/ping/metadata.json";
import curlTool from "../../../../backend/tool_registry/curl/metadata.json";
import httpieTool from "../../../../backend/tool_registry/httpie/metadata.json";
import hping3Tool from "../../../../backend/tool_registry/hping3/metadata.json";
import fpingTool from "../../../../backend/tool_registry/fping/metadata.json";
import nmapTool from "../../../../backend/tool_registry/nmap/metadata.json";
import whoisTool from "../../../../backend/tool_registry/whois/metadata.json";
import ffufTool from "../../../../backend/tool_registry/ffuf/metadata.json";
import gobusterTool from "../../../../backend/tool_registry/gobuster/metadata.json";
import subfinderTool from "../../../../backend/tool_registry/subfinder/metadata.json";
import hashcatTool from "../../../../backend/tool_registry/hashcat/metadata.json";
import johntheripperTool from "../../../../backend/tool_registry/johntheripper/metadata.json";
import hydraTool from "../../../../backend/tool_registry/hydra/metadata.json";

function Workspace(){

    const [selectedTool,setSelectedTool] = useState(null);
    const [generatedCommand, setGeneratedCommand] = useState("");
    const [finalCommand,setFinalCommand] = useState("");
    const [terminalOutput,setTerminalOutput] = useState("");
    const [toolHovered,setToolHovered] = useState(false);
    const [resizeHeight,setResizeHeight] = useState(280);
    const [isDragging,setIsDragging] = useState(false);
    const hoverTimer = useRef(null);
    const rightPanelRef = useRef(null);

    useEffect(() => {
        if(selectedTool){
            setGeneratedCommand(selectedTool.binary);
        }
        else{
            setGeneratedCommand("");
        }
    },[selectedTool])

    function handleMouseEnter(){
        hoverTimer.current = setTimeout(() => {
            setToolHovered(true);
        }, 500);
    }

    function handleMouseLeave() {
        clearTimeout(hoverTimer.current);
        setToolHovered(false);
    }

    function startResize(){
        setIsDragging(true);
    }

    function stopResize() {
        setIsDragging(false);
    }

    useEffect(() => {
        function handleMouseMove(e){
            if(!isDragging) return;
            if(!rightPanelRef.current) return;

            const top = rightPanelRef.current.getBoundingClientRect().top;
            const newHeight = e.clientY - top;

            const clampedHeight = Math.min(
                500,
                Math.max(160,newHeight)
            );

            setResizeHeight(clampedHeight);
        }

        window.addEventListener(
            "mousemove",
            handleMouseMove
        );

        window.addEventListener(
            "mouseup",
            stopResize
        );

        return () => {
            window.removeEventListener(
                "mousemove",
                handleMouseMove
            );
            window.removeEventListener(
                "mouseup",
                stopResize
            );
        }
    },[isDragging]);

    return(
        <main className="workspace">

            <Header />

                <section className="workspace-body">

                    <Sidebar
                        setSelectedTool={setSelectedTool}
                        tools={[
                            /* Linux Basics */
                            whoamiTool,
                            unameTool,
                            ifconfigTool,
                            pingTool,
                            manTool,
                            /* Web Browsing */
                            curlTool,
                            httpieTool,
                            /* Reconnaissance */
                            hping3Tool,
                            fpingTool,
                            nmapTool,
                            whoisTool,
                            /* Brute Force */
                            subfinderTool,
                            ffufTool,
                            gobusterTool,
                            /* Password Crackers */
                            hashcatTool,
                            johntheripperTool,
                            hydraTool
                        ]}
                    />

                    {toolHovered && (
                        <div className="workspace-overlay"/>
                    )}


                    <section className="center-panel">
                        {selectedTool && (
                            <>
                                <ToolPanel
                                    tool={selectedTool}
                                    onMouseEnter={handleMouseEnter}
                                    onMouseLeave={handleMouseLeave}
                                    expanded={toolHovered}
                                />

                                <CommandBuilder
                                    tool={selectedTool}
                                    generatedCommand={generatedCommand}
                                    setGeneratedCommand={setGeneratedCommand}
                                />

                                <Run
                                    tool={selectedTool}
                                    generatedCommand={generatedCommand}
                                    setFinalCommand={setFinalCommand}
                                    setTerminalOutput={setTerminalOutput}
                                />
                            </>
                        )}
                    </section>
                    <section className="right-panel" ref={rightPanelRef}>

                        <LearningNotes
                            height={resizeHeight}
                        />

                        <div className="panel-divider" onMouseDown={startResize}></div>

                        <Mentor
                            height={`calc(100% - ${resizeHeight}px - 10px)`}
                        />

                    </section>

                </section>

                <Terminal
                    cmd={finalCommand}
                    output={terminalOutput}
                />

        </main>
    );
}

export default Workspace;
