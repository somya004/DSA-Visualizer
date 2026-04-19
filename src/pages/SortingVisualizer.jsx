import { useState, useEffect, useCallback } from 'react'
import { bubbleSort } from '../algorithms/bubbleSort'
import { selectionSort } from '../algorithms/selectionSort'
import { insertionSort } from '../algorithms/insertionSort'
import { mergeSort } from '../algorithms/mergeSort'
import AlgorithmInfoPanel from '../components/AlgorithmInfoPanel'
import { sortingAlgorithmInfo } from '../data/algorithmInfo'

const SortingVisualizer = () => {
  const [array, setArray] = useState([])
  const [arraySize, setArraySize] = useState(30)
  const [sortingSpeed, setSortingSpeed] = useState(50)
  const [isSorting, setIsSorting] = useState(false)
  const [selectedAlgorithm, setSelectedAlgorithm] = useState('bubbleSort')
  const [comparingIndices, setComparingIndices] = useState([])
  const [swappingIndices, setSwappingIndices] = useState([])
  const [sortedIndices, setSortedIndices] = useState([])
  const [currentStep, setCurrentStep] = useState(0)
  const [totalSteps, setTotalSteps] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [animations, setAnimations] = useState([])

  const generateRandomArray = useCallback(() => {
    const newArray = []
    for (let i = 0; i < arraySize; i++) {
      newArray.push(Math.floor(Math.random() * 400) + 10)
    }
    setArray(newArray)
    setSortedIndices([])
    setComparingIndices([])
    setSwappingIndices([])
  }, [arraySize])

  useEffect(() => {
    generateRandomArray()
  }, [generateRandomArray])

  const sleep = (ms) => {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  const updateArrayWithAnimation = async (animations) => {
    setIsSorting(true)
    setAnimations(animations)
    setTotalSteps(animations.length)
    setCurrentStep(0)
    setIsPaused(false)
    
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
      
      if (animation.type === 'compare') {
        setComparingIndices(animation.indices)
        setSwappingIndices([])
        setCurrentStep(i)
        await sleep(101 - sortingSpeed)
      } else if (animation.type === 'swap') {
        setSwappingIndices(animation.indices)
        setComparingIndices([])
        setArray(animation.newArray)
        setCurrentStep(i)
        await sleep(101 - sortingSpeed)
      } else if (animation.type === 'sorted') {
        setSortedIndices(prev => [...prev, ...animation.indices])
        setComparingIndices([])
        setSwappingIndices([])
        setCurrentStep(i)
        await sleep(101 - sortingSpeed)
      }
    }
    
    setComparingIndices([])
    setSwappingIndices([])
    setIsSorting(false)
    setCurrentStep(animations.length)
  }

  const togglePause = () => {
    setIsPaused(!isPaused)
  }

  const stopSorting = () => {
    setIsSorting(false)
    setIsPaused(false)
    setComparingIndices([])
    setSwappingIndices([])
    setCurrentStep(0)
  }

  const handleSort = async () => {
    if (isSorting) return
    
    const algorithms = {
      bubbleSort,
      selectionSort,
      insertionSort,
      mergeSort
    }
    
    const selectedAlgo = algorithms[selectedAlgorithm]
    if (selectedAlgo) {
      const animations = selectedAlgo([...array])
      await updateArrayWithAnimation(animations)
    }
  }

  const getBarColor = (index) => {
    if (sortedIndices.includes(index)) return 'bg-green-500'
    if (swappingIndices.includes(index)) return 'bg-red-500'
    if (comparingIndices.includes(index)) return 'bg-yellow-500'
    return 'bg-blue-500'
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-50 p-4 md:p-8 animate-fade-in">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Sorting Visualizer
            </span>
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Watch algorithms sort data in real-time with beautiful animations
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content Area */}
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white dark:bg-dark-100 rounded-2xl shadow-soft border border-gray-100 dark:border-dark-200 p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Array Size: <span className="text-blue-600 dark:text-blue-400">{arraySize}</span>
                  </label>
                  <input
                    type="range"
                    min="10"
                    max="100"
                    value={arraySize}
                    onChange={(e) => setArraySize(Number(e.target.value))}
                    disabled={isSorting}
                    className="w-full h-2 bg-gray-200 dark:bg-dark-300 rounded-lg appearance-none cursor-pointer slider"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Speed: <span className="text-green-600 dark:text-green-400">{sortingSpeed}%</span>
                  </label>
                  <input
                    type="range"
                    min="1"
                    max="100"
                    value={sortingSpeed}
                    onChange={(e) => setSortingSpeed(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 dark:bg-dark-300 rounded-lg appearance-none cursor-pointer slider"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Algorithm
                  </label>
                  <select
                    value={selectedAlgorithm}
                    onChange={(e) => setSelectedAlgorithm(e.target.value)}
                    disabled={isSorting}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-dark-300 bg-white dark:bg-dark-200 text-gray-700 dark:text-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  >
                    <option value="bubbleSort">Bubble Sort</option>
                    <option value="selectionSort">Selection Sort</option>
                    <option value="insertionSort">Insertion Sort</option>
                    <option value="mergeSort">Merge Sort</option>
                  </select>
                </div>
                
                <div className="flex items-end space-x-2">
                  <button
                    onClick={generateRandomArray}
                    disabled={isSorting}
                    className="flex-1 bg-gray-600 hover:bg-gray-700 disabled:bg-gray-400 dark:bg-gray-700 dark:hover:bg-gray-600 dark:disabled:bg-gray-500 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:scale-100 shadow-soft hover:shadow-soft-lg"
                  >
                    <span className="flex items-center justify-center">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                      </svg>
                      New Array
                    </span>
                  </button>
                  <div className="flex items-end space-x-2">
                    <button
                      onClick={handleSort}
                      disabled={isSorting}
                      className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:scale-100 shadow-soft hover:shadow-glow disabled:shadow-none"
                    >
                      <span className="flex items-center justify-center">
                        {isSorting ? (
                          <>
                            <svg className="animate-spin w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <circle className="opacity-25" cx="12" cy="12" r="10" strokeWidth="4"></circle>
                              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Sorting...
                          </>
                        ) : (
                          <>
                            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                              <path strokeLinecap="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Start Sort
                          </>
                        )}
                      </span>
                    </button>
                    {isSorting && (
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
              </div>
              
              {/* Step Display */}
              {isSorting && (
                <div className="bg-blue-50 dark:bg-blue-900/30 rounded-xl p-4 mb-4 border border-blue-100 dark:border-blue-800/30">
                  <div className="text-center">
                    <div className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                      Step {currentStep} of {totalSteps}
                    </div>
                    <div className="text-lg font-bold text-blue-600 dark:text-blue-400">
                      {comparingIndices.length > 0 && `Comparing indices ${comparingIndices.join(' and ')}`}
                      {swappingIndices.length > 0 && `Swapping indices ${swappingIndices.join(' and ')}`}
                      {comparingIndices.length === 0 && swappingIndices.length === 0 && 'Processing...'}
                    </div>
                  </div>
                </div>
              )}
              
              <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
                <div className="flex items-center space-x-2 px-3 py-1 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-700 dark:text-gray-300">Unsorted</span>
                </div>
                <div className="flex items-center space-x-2 px-3 py-1 bg-yellow-50 dark:bg-yellow-900/30 rounded-lg">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-gray-700 dark:text-gray-300">Comparing</span>
                </div>
                <div className="flex items-center space-x-2 px-3 py-1 bg-red-50 dark:bg-red-900/30 rounded-lg">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-gray-700 dark:text-gray-300">Swapping</span>
                </div>
                <div className="flex items-center space-x-2 px-3 py-1 bg-green-50 dark:bg-green-900/30 rounded-lg">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-gray-700 dark:text-gray-300">Sorted</span>
                </div>
              </div>
            </div>
            
            <div className="bg-white dark:bg-dark-100 rounded-2xl shadow-soft border border-gray-100 dark:border-dark-200 p-6">
              <div className="flex items-end justify-center space-x-1" style={{ height: '450px' }}>
                {array.map((value, index) => (
                  <div
                    key={index}
                    className={`transition-all duration-300 rounded-t-sm ${getBarColor(index)} hover:opacity-80`}
                    style={{
                      height: `${(value / 410) * 100}%`,
                      width: `${100 / array.length}%`,
                      minWidth: '2px',
                      boxShadow: isSorting && (comparingIndices.includes(index) || swappingIndices.includes(index)) ? '0 0 10px rgba(59, 130, 246, 0.5)' : 'none'
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
          
          {/* Side Panel */}
          <div className="lg:col-span-1">
            <AlgorithmInfoPanel 
              algorithmInfo={sortingAlgorithmInfo[selectedAlgorithm]} 
              algorithmType="sorting"
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default SortingVisualizer
