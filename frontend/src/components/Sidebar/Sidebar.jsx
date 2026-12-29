import { useState } from "react";

function Sidebar({setSelectedTool,tools}) {

    const grouped = {};
    const [expandedCategories,setExpandedCategories] = useState({});

    for (const tool of tools){
        if (!grouped[tool.category]){
            grouped[tool.category]=[];
        }
        grouped[tool.category].push(tool);
    }

    function toggleCategory(categoryName){
        setExpandedCategories(prev => ({
            ...prev,
            [categoryName]: !prev[categoryName]
        }));
    }

    return (
        <aside className="sidebar">
            {Object.entries(grouped).map(([categoryName,categoryTools]) => (
                <div
                    key={categoryName}
                    className="sidebar-category"
                >
                    <div className="category-header" onClick={() => toggleCategory(categoryName)}>
                        <h3 className="category-title">
                            {categoryName}
                        </h3>

                        <span
                            className={
                                expandedCategories[categoryName]
                                    ? "dropdown-arrow open"
                                    : "dropdown-arrow"
                            }
                        >
                            ▶
                        </span>

                    </div>

                    <div
                        className={
                            expandedCategories[categoryName]
                                ? "tool-list open"
                                : "tool-list"
                    }>
                        {categoryTools.map((tool) =>(
                            <button
                                key={tool.binary}
                                className="tool-button"
                                onClick={() => setSelectedTool(tool)}
                            >
                                {tool.tool_name}
                            </button>
                        ))}
                    </div>
                </div>
            ))}
        </aside>
    );
}

export default Sidebar;
