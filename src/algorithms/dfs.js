export const dfs = (adjacencyList, startNode) => {
  const animations = []
  const visited = new Set()
  
  const dfsHelper = (node) => {
    if (visited.has(node)) return
    
    visited.add(node)
    animations.push({
      type: 'visit',
      node: node
    })
    
    const neighbors = adjacencyList[node] || []
    
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        dfsHelper(neighbor)
      }
    }
  }
  
  dfsHelper(startNode)
  
  return animations
}
