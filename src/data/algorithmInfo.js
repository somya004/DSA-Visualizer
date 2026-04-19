export const sortingAlgorithmInfo = {
  bubbleSort: {
    name: 'Bubble Sort',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    explanation: 'Repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order. The pass through the list is repeated until the list is sorted.',
    bestCase: 'O(n)',
    averageCase: 'O(n²)',
    worstCase: 'O(n²)',
    stable: 'Yes'
  },
  selectionSort: {
    name: 'Selection Sort',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    explanation: 'Divides the input list into two parts: a sorted sublist which is built up from left to right, and a sublist of the remaining unsorted items. It repeatedly selects the smallest element from the unsorted sublist.',
    bestCase: 'O(n²)',
    averageCase: 'O(n²)',
    worstCase: 'O(n²)',
    stable: 'No'
  },
  insertionSort: {
    name: 'Insertion Sort',
    timeComplexity: 'O(n²)',
    spaceComplexity: 'O(1)',
    explanation: 'Builds the final sorted array one item at a time. It iterates through the input elements and inserts each element into its proper position in the sorted part of the array.',
    bestCase: 'O(n)',
    averageCase: 'O(n²)',
    worstCase: 'O(n²)',
    stable: 'Yes'
  },
  mergeSort: {
    name: 'Merge Sort',
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    explanation: 'Divides the array into two halves, recursively sorts each half, and then merges the two sorted halves. It follows the divide-and-conquer paradigm.',
    bestCase: 'O(n log n)',
    averageCase: 'O(n log n)',
    worstCase: 'O(n log n)',
    stable: 'Yes'
  }
}

export const graphAlgorithmInfo = {
  bfs: {
    name: 'Breadth First Search (BFS)',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    explanation: 'Explores all vertices at the present depth before moving on to vertices at the next depth level. It uses a queue data structure to keep track of vertices to visit.',
    bestCase: 'O(V + E)',
    averageCase: 'O(V + E)',
    worstCase: 'O(V + E)',
    useCase: 'Shortest path in unweighted graphs'
  },
  dfs: {
    name: 'Depth First Search (DFS)',
    timeComplexity: 'O(V + E)',
    spaceComplexity: 'O(V)',
    explanation: 'Explores as far as possible along each branch before backtracking. It uses a stack data structure (either explicitly or through recursion) to keep track of vertices to visit.',
    bestCase: 'O(V + E)',
    averageCase: 'O(V + E)',
    worstCase: 'O(V + E)',
    useCase: 'Topological sorting, cycle detection'
  }
}

export const getAlgorithmInfo = (algorithm, type) => {
  if (type === 'sorting') {
    return sortingAlgorithmInfo[algorithm] || null
  } else if (type === 'graph') {
    return graphAlgorithmInfo[algorithm] || null
  }
  return null
}
