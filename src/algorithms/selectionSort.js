export const selectionSort = (arr) => {
  const animations = []
  const array = [...arr]
  const n = array.length

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i
    
    for (let j = i + 1; j < n; j++) {
      animations.push({
        type: 'compare',
        indices: [minIdx, j]
      })
      
      if (array[j] < array[minIdx]) {
        minIdx = j
      }
    }
    
    if (minIdx !== i) {
      animations.push({
        type: 'swap',
        indices: [i, minIdx],
        newArray: [...array]
      })
      
      const temp = array[i]
      array[i] = array[minIdx]
      array[minIdx] = temp
    }
    
    animations.push({
      type: 'sorted',
      indices: [i]
    })
  }
  
  animations.push({
    type: 'sorted',
    indices: [n - 1]
  })
  
  return animations
}
