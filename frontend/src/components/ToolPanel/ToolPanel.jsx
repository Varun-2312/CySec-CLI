function ToolPanel({tool,onMouseEnter,onMouseLeave,expanded}) {

    return (
      <section className={`tool-panel ${expanded ? "expanded" : ""}`}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
      >

        <div className="tool-header">

          <h2 className="tool-name">
            &gt;_ {tool.tool_name}
          </h2>

          <div className={`difficulty-pill ${tool.difficulty}`}>
            {tool.difficulty}
          </div>

        </div>

        <p className="tool-description">
          {tool.description}
        </p>

          <div className="examples">
            <h3 className="examples-title">
              Examples
            </h3>

            {tool.examples.map(example =>(
                <div
                  key={example.command}
                  className="example-item">
                    <code>{example.command}</code>

                    <p>{example.purpose}</p>
                </div>
            ))}

          </div>
      </section>
    );
}

export default ToolPanel;
