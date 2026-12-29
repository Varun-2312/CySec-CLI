const API = "http://localhost:8000";

export async function createSession() {
    const response = await fetch(
        `${API}/tools/session/create`,
        {
            method:"POST"
        }
    );

    if (!response.ok){
        throw new Error(await response.text());
    }

    return await response.json();
}

export async function runTool(toolName,command) {

    const response = await fetch(
        `${API}/tools/${toolName}/run`,
        {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify({
                command,
                session_id: sessionStorage.getItem("session_id")
            })
        }
    );

    if (!response.ok) {
        throw new Error(await response.text());
    }

    return await response.json();

}

export async function mentorChat(sessionId,userMessage) {

    const response = await fetch(
        `${API}/tools/ai/chat`,
        {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                session_id:sessionId,
                user_message:userMessage
            })
        }
    );

    if (!response.ok){
        throw new Error(await response.text());
    }

    return await response.json();

}
