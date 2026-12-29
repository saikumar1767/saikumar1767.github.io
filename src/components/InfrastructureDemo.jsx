import React, { useState } from "react";

// Local illustration of the Azure project's Terraform naming expressions.
export default function InfrastructureDemo() {
  const [workspace, setWorkspace] = useState("dev");
  const prefix = `sample-${workspace}`;
  return (
    <div className="sample infrastructure-demo">
      <div className="sample-label">Example Terraform workspace</div>
      <div className="workspaces interactive" role="group" aria-label="Terraform workspace">
        {["dev", "prod"].map(name => (
          <button key={name} type="button" aria-pressed={workspace === name}
            onClick={() => setWorkspace(name)}>
            {name}
          </button>
        ))}
      </div>
      <dl aria-live="polite" aria-atomic="true">
        <div><dt>Resource group</dt><dd>{prefix}-rg</dd></div>
        <div><dt>Virtual network</dt><dd>{prefix}-vnet</dd></div>
        <div><dt>Linux VM</dt><dd>{prefix}-vm-1</dd></div>
      </dl>
    </div>
  );
}
