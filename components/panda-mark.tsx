import React from "react";
export function PandaMark({size=42}:{size?:number}){return <span className="pandaVoxel" style={{width:size,height:size}} aria-label="Turbo Panda"><i className="voxel-ear left"/><i className="voxel-ear right"/><i className="voxel-face"><b/><em/><strong/></i><i className="voxel-muzzle"/></span>}
