import { useState, useRef, useEffect, useCallback } from 'react'
import { bfs } from '../algorithms/bfs'
import { dfs } from '../algorithms/dfs'
import AlgorithmInfoPanel from '../components/AlgorithmInfoPanel'
import { graphAlgorithmInfo } from '../data/algorithmInfo'

const GraphVisualizer = () => {
  const canvasRef = useRef(null)
  const [nodes, setNodes] = useState([])
  const [edges, setEdges] = useState([])
  const [adjacencyList, setAdjacencyList] = useState({})
  const [mode, setMode] = useState('addNode') // addNode, addEdge, selectStart
  const [selectedNode, setSelectedNode] = useState(null)
  const [startNode, setStartNode] = useState(null)
  const [visitedNodes, setVisitedNodes] = useState([])
  const [traversalOrder, setTraversalOrder] = useState([])
  const [isTraversing, setIsTraversing] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('bfs')
  const [isPaused, setIsPaused] = useState(false)
  const [totalSteps, setTotalSteps] = useState(0)
  const [currentNode, setCurrentNode] = useState('')

  const NODE_RADIUS = 20
  const NODE_COLOR = '#3B82F6'
  const SELECTED_COLOR = '#F59E0B'
  const START_COLOR = '#10B981'
  const VISITED_COLOR = '#8B5CF6'
  const EDGE_COLOR = '#6B7280'
  
  // Dark mode colors
  const getDarkModeColors = () => {
    if (typeof window !== 'undefined' && document.documentElement.classList.contains('dark')) {
      return {
        NODE_COLOR: '#60A5FA',
        SELECTED_COLOR: '#FBBF24',
        START_COLOR: '#34D399',
        VISITED_COLOR: '#A78BFA',
        EDGE_COLOR: '#9CA3AF'
      }
    }
    return {
      NODE_COLOR,
      SELECTED_COLOR,
      START_COLOR,
      VISITED_COLOR,
      EDGE_COLOR
    }
  }

  const updateAdjacencyList = useCallback(() => {
    const newAdjList = {}
    nodes.forEach(node => {
      newAdjList[node.id] = []
    })
    edges.forEach(edge => {
      newAdjList[edge.from].push(edge.to)
      newAdjList[edge.to].push(edge.from) // Undirected graph
    })
    setAdjacencyList(newAdjList)
  }, [nodes, edges])

  useEffect(() => {
    updateAdjacencyList()
  }, [nodes, edges, updateAdjacencyList])

  const drawGraph = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    
    const colors = getDarkModeColors()

    // Draw edges
    edges.forEach(edge => {
      const fromNode = nodes.find(n => n.id === edge.from)
      const toNode = nodes.find(n => n.id === edge.to)
      
      if (fromNode && toNode) {
        ctx.beginPath()
        ctx.moveTo(fromNode.x, fromNode.y)
        ctx.lineTo(toNode.x, toNode.y)
        ctx.strokeStyle = colors.EDGE_COLOR
        ctx.lineWidth = 2
        ctx.stroke()
      }
    })

    // Draw nodes
    nodes.forEach(node => {
      ctx.beginPath()
      ctx.arc(node.x, node.y, NODE_RADIUS, 0, 2 * Math.PI)
      
      // Determine node color
      if (node.id === startNode) {
        ctx.fillStyle = colors.START_COLOR
      } else if (visitedNodes.includes(node.id)) {
        const orderIndex = traversalOrder.indexOf(node.id)
        if (orderIndex <= currentStep && orderIndex !== -1) {
          ctx.fillStyle = colors.VISITED_COLOR
        } else {
          ctx.fillStyle = colors.NODE_COLOR
        }
      } else if (selectedNode === node.id) {
        ctx.fillStyle = colors.SELECTED_COLOR
      } else {
        ctx.fillStyle = colors.NODE_COLOR
      }
      
      ctx.fill()
      ctx.strokeStyle = '#1F2937'
      ctx.lineWidth = 2
      ctx.stroke()

      // Draw node label
      ctx.fillStyle = 'white'
      ctx.font = 'bold 14px Arial'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(node.id, node.x, node.y)
    })
  }, [nodes, edges, selectedNode, startNode, visitedNodes, traversalOrder, currentStep])

  useEffect(() => {
    drawGraph()
  }, [drawGraph])

  const handleCanvasClick = (e) => {
    if (isTraversing) return

    const canvas = canvasRef.current
    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    // Check if clicking on a node
    const clickedNode = nodes.find(node => {
      const distance = Math.sqrt(Math.pow(x - node.x, 2) + Math.pow(y - node.y, 2))
      return distance <= NODE_RADIUS
    })

    if (mode === 'addNode' && !clickedNode) {
      // Add new node
      const newNode = {
        id: String.fromCharCode(65 + nodes.length), // A, B, C, ...
        x,
        y
      }
      setNodes([...nodes, newNode])
    } else if (mode === 'addEdge') {
      if (clickedNode) {
        if (!selectedNode) {
          setSelectedNode(clickedNode.id)
        } else if (selectedNode !== clickedNode.id) {
          // Create edge
          const edgeExists = edges.some(
            edge => (edge.from === selectedNode && edge.to === clickedNode.id) ||
                   (edge.from === clickedNode.id && edge.to === selectedNode)
          )
          
          if (!edgeExists) {
            setEdges([...edges, { from: selectedNode, to: clickedNode.id }])
          }
          setSelectedNode(null)
        } else {
          setSelectedNode(null)
        }
      }
    } else if (mode === 'selectStart') {
      if (clickedNode) {
        setStartNode(clickedNode.id)
      }
    }
  }

  const sleep = (ms) => {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  const animateTraversal = async (animations) => {
    setIsTraversing(true)
    setVisitedNodes([])
    setTraversalOrder([])
    setCurrentStep(0)
    setTotalSteps(animations.length)
    setIsPaused(false)
    setCurrentNode('')

    for (let i = 0; i < animations.length; i++) {
      // Wait for pause to be lifted
      while (isPaused && i < animations.length) {
        await new Promise(resolve => {
          const checkPause = setInterval(() => {
            if (!isPaused) {
              clearInterval(checkPause)
              resolve()
            }
          }, 100)
        })
        await new Promise(resolve => setTimeout(resolve, 100))
      }
      
      const animation = animations[i]
      
      if (animation.type === 'visit') {
        setVisitedNodes(prev => [...prev, animation.node])
        setTraversalOrder(prev => [...prev, animation.node])
        setCurrentStep(i)
        setCurrentNode(animation.node)
        await sleep(1000)
      }
    }

    setIsTraversing(false)
    setCurrentNode('')
    setCurrentStep(animations.length)
  }

  const togglePause = () => {
    setIsPaused(!isPaused)
  }

  const stopTraversal = () => {
    setIsTraversing(false)
    setIsPaused(false)
    setVisitedNodes([])
    setTraversalOrder([])
    setCurrentStep(0)
    setCurrentNode('')
  }

  const runBFS = async () => {
    if (!startNode || Object.keys(adjacencyList).length === 0) return
    
    setSelectedAlgorithm('bfs')
    const animations = bfs(adjacencyList, startNode)
    await animateTraversal(animations)
  }

  const runDFS = async () => {
    if (!startNode || Object.keys(adjacencyList).length === 0) return
    
    setSelectedAlgorithm('dfs')
    const animations = dfs(adjacencyList, startNode)
    await animateTraversal(animations)
  }

  const resetGraph = () => {
    setNodes([])
    setEdges([])
    setAdjacencyList({})
    setSelectedNode(null)
    setStartNode(null)
    setVisitedNodes([])
    setTraversalOrder([])
    setCurrentStep(0)
    setIsTraversing(false)
  }

  const resetTraversal = () => {
    setVisitedNodes([])
    setTraversalOrder([])
    setCurrentStep(0)
    setIsTraversing(false)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-50 p-4 md:p-8 animate-fade-in">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Graph Visualizer
            </span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Create interactive graphs and explore traversal algorithms
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content Area */}
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white dark:bg-dark-100 rounded-2xl shadow-soft border border-gray-100 dark:border-dark-200 p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Mode
                  </label>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => { setMode('addNode'); setSelectedNode(null) }}
                      disabled={isTraversing}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 ${
                        mode === 'addNode' 
                          ? 'bg-blue-600 text-white shadow-soft' 
                          : 'bg-gray-200 dark:bg-dark-300 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-dark-400'
                      }`}
                    >
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeWidth="2" d="M12 4v16m8-8H4" />
                        </svg>
                        Add Node
                      </span>
                    </button>
                    <button
                      onClick={() => { setMode('addEdge'); setSelectedNode(null) }}
                      disabled={isTraversing}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 ${
                        mode === 'addEdge' 
                          ? 'bg-blue-600 text-white shadow-soft' 
                          : 'bg-gray-200 dark:bg-dark-300 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-dark-400'
                      }`}
                    >
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeWidth="2" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                        </svg>
                        Add Edge
                      </span>
                    </button>
                    <button
                      onClick={() => { setMode('selectStart'); setSelectedNode(null) }}
                      disabled={isTraversing}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 transform hover:scale-105 ${
                        mode === 'selectStart' 
                          ? 'bg-blue-600 text-white shadow-soft' 
                          : 'bg-gray-200 dark:bg-dark-300 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-dark-400'
                      }`}
                    >
                      <span className="flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314-11.314l4.243 4.243a1.998 1.998 0 010 2.827z" />
                        </svg>
                        Select Start
                      </span>
                    </button>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Traversal Algorithms
                  </label>
                  <div className="flex gap-2">
                    <button
                      onClick={runBFS}
                      disabled={isTraversing || !startNode}
                      className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 disabled:from-gray-400 disabled:to-gray-500 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:scale-100 shadow-soft hover:shadow-glow disabled:shadow-none"
                    >
                      <span className="flex items-center justify-center">
                        {isTraversing && selectedAlgorithm === 'bfs' ? (
                          <>
                            <svg className="animate-spin w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            BFS Running
                          </>
                        ) : (
                          <>
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                            </svg>
                            Run BFS
                          </>
                        )}
                      </span>
                    </button>
                    <button
                      onClick={runDFS}
                      disabled={isTraversing || !startNode}
                      className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 disabled:from-gray-400 disabled:to-gray-500 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:scale-100 shadow-soft hover:shadow-glow disabled:shadow-none"
                    >
                      <span className="flex items-center justify-center">
                        {isTraversing && selectedAlgorithm === 'dfs' ? (
                          <>
                            <svg className="animate-spin w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            DFS Running
                          </>
                        ) : (
                          <>
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                            </svg>
                            Run DFS
                          </>
                        )}
                      </span>
                    </button>
                    {isTraversing && (
                      <button
                        onClick={togglePause}
                        className="flex-1 bg-yellow-600 hover:bg-yellow-700 disabled:bg-gray-400 dark:bg-yellow-700 dark:hover:bg-yellow-800 dark:disabled:bg-gray-500 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:scale-100 shadow-soft"
                      >
                        <span className="flex items-center justify-center">
                          {isPaused ? (
                            <>
                              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeWidth="2" d="M14.752 11.168l3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                              </svg>
                              Resume
                            </>
                          ) : (
                            <>
                              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeWidth="2" d="M10 9v6h4m0 0v8m0 8l-8 8-4-4-6 6" />
                              </svg>
                              Pause
                            </>
                          )}
                        </span>
                      </button>
                    )}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Actions
                  </label>
                  <div className="flex gap-2">
                    <button
                      onClick={resetTraversal}
                      disabled={isTraversing}
                      className="flex-1 bg-yellow-600 hover:bg-yellow-700 disabled:bg-gray-400 dark:bg-yellow-700 dark:hover:bg-yellow-800 dark:disabled:bg-gray-500 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:scale-100 shadow-soft"
                    >
                      <span className="flex items-center justify-center">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        Reset
                      </span>
                    </button>
                    <button
                      onClick={resetGraph}
                      disabled={isTraversing}
                      className="flex-1 bg-red-600 hover:bg-red-700 disabled:bg-gray-400 dark:bg-red-700 dark:hover:bg-red-800 dark:disabled:bg-gray-500 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:scale-100 shadow-soft"
                    >
                      <span className="flex items-center justify-center">
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                        Clear
                      </span>
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
                <div className="flex items-center space-x-2 px-3 py-1 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-700 dark:text-gray-300">Normal</span>
                </div>
                <div className="flex items-center space-x-2 px-3 py-1 bg-amber-50 dark:bg-amber-900/30 rounded-lg">
                  <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                  <span className="text-gray-700 dark:text-gray-300">Selected</span>
                </div>
                <div className="flex items-center space-x-2 px-3 py-1 bg-green-50 dark:bg-green-900/30 rounded-lg">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700 dark:text-gray-300">Start</span>
                </div>
                <div className="flex items-center space-x-2 px-3 py-1 bg-purple-50 dark:bg-purple-900/30 rounded-lg">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="text-gray-700 dark:text-gray-300">Visited</span>
                </div>
              </div>
              
              {/* Step Display */}
              {isTraversing && (
                <div className="bg-green-50 dark:bg-green-900/30 rounded-xl p-4 mb-4 border border-green-100 dark:border-green-800/30">
                  <div className="text-center">
                    <div className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Step {currentStep} of {totalSteps}
                    </div>
                    <div className="text-lg font-bold text-green-600 dark:text-green-400">
                      {currentNode && `Visiting node ${currentNode}`}
                      {!currentNode && 'Processing...'}
                    </div>
                  </div>
                </div>
              )}
              
              {startNode && (
                <div className="mt-4 text-center">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Start Node: <span className="text-green-600 dark:text-green-400 font-bold bg-green-50 dark:bg-green-900/30 px-2 py-1 rounded-lg">{startNode}</span>
                  </span>
                </div>
              )}
              
              {traversalOrder.length > 0 && (
                <div className="mt-4 text-center">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Traversal Order: 
                  </span>
                  <div className="mt-2">
                    <span className="text-purple-600 dark:text-purple-400 font-bold bg-purple-50 dark:bg-purple-900/30 px-3 py-2 rounded-lg inline-block">
                      {traversalOrder.slice(0, currentStep + 1).join(' → ')}
                    </span>
                  </div>
                </div>
              )}
            </div>
            
            <div className="bg-white dark:bg-dark-100 rounded-2xl shadow-soft border border-gray-100 dark:border-dark-200 p-6">
              <canvas
                ref={canvasRef}
                width={800}
                height={500}
                onClick={handleCanvasClick}
                className="border-2 border-gray-200 dark:border-dark-300 rounded-xl cursor-crosshair w-full bg-gray-50 dark:bg-dark-200"
                style={{ maxWidth: '800px', margin: '0 auto', display: 'block' }}
              />
            </div>
            
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-2xl p-6 border border-blue-100 dark:border-blue-800/30">
              <h3 className="font-semibold text-gray-800 dark:text-gray-100 mb-4 flex items-center">
                <svg className="w-5 h-5 mr-2 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                How to Use
              </h3>
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div className="space-y-2">
                  <div className="flex items-start space-x-2">
                    <span className="text-blue-600 dark:text-blue-400 font-bold">1.</span>
                    <div>
                      <strong className="text-gray-700 dark:text-gray-300">Add Node:</strong>
                      <p className="text-gray-600 dark:text-gray-400">Click empty space to create nodes</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-blue-600 dark:text-blue-400 font-bold">2.</span>
                    <div>
                      <strong className="text-gray-700 dark:text-gray-300">Add Edge:</strong>
                      <p className="text-gray-600 dark:text-gray-400">Click two nodes to connect them</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-start space-x-2">
                    <span className="text-blue-600 dark:text-blue-400 font-bold">3.</span>
                    <div>
                      <strong className="text-gray-700 dark:text-gray-300">Select Start:</strong>
                      <p className="text-gray-600 dark:text-gray-400">Choose starting node</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <span className="text-blue-600 dark:text-blue-400 font-bold">4.</span>
                    <div>
                      <strong className="text-gray-700 dark:text-gray-300">Run Algorithm:</strong>
                      <p className="text-gray-600 dark:text-gray-400">Execute BFS or DFS traversal</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Side Panel */}
          <div className="lg:col-span-1">
            <AlgorithmInfoPanel 
              algorithmInfo={graphAlgorithmInfo[selectedAlgorithm]} 
              algorithmType="graph"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default GraphVisualizer
