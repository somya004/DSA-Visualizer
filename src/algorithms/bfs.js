export const bfs = (adjacencyList, startNode) => {
  const animations = []
  const visited = new Set()
  const queue = [startNode]
  
  visited.add(startNode)
  
  while (queue.length > 0) {
    const currentNode = queue.shift()
    
    animations.push({
      type: 'visit',
      node: currentNode
    })
    
    const neighbors = adjacencyList[currentNode] || []
    
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor)
        queue.push(neighbor)
      }
    }
  }
  
  return animations
}
