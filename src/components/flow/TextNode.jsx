import React, { memo } from 'react';
import { Handle, useStore, Position, useReactFlow } from 'reactflow';

const dimensionAttrs = ['width', 'height'];

export default memo(({ id }) => {
  const { setNodes } = useReactFlow();

  // Get current node dimensions from the store
  const dimensions = useStore((s) => {
    const node = s.nodeInternals.get(id);

    if (
      !node || // node doesn't exist
      !node.width || // width not set
      !node.height || // height not set
      !s.edges.some((edge) => edge.target === id) // no edges pointing to this node
    ) {
      return null;
    }

    return {
      width: node.width,
      height: node.height,
    };
  });

  // Function to update node dimensions dynamically
  const updateDimension = (attr) => (event) => {
    setNodes((nds) =>
      nds.map((n) => {
        if (n.id === id) {
          return {
            ...n,
            style: {
              ...n.style,
              [attr]: parseInt(event.target.value, 10), // parse safely
            },
          };
        }
        return n;
      })
    );
  };

  return (
    <>
      <div className="wrapper gradient">
        <div className="inner">
          {dimensionAttrs.map((attr) => (
            <div key={attr}>
              <label>Node {attr}</label>
              <input
                type="number"
                value={dimensions ? parseInt(dimensions[attr], 10) : 0}
                onChange={updateDimension(attr)}
                className="nodrag"
                disabled={!dimensions}
              />
            </div>
          ))}
          {!dimensions && <p>No node connected</p>}
        </div>
      </div>

      <Handle type="target" position={Position.Top} />
    </>
  );
});