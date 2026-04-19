export const bubbleSort = (arr) => {
  const animations = []
  const array = [...arr]
  const n = array.length

  for (let i = 0; i < n - 1; i++) {
    let swapped = false
    
    for (let j = 0; j < n - i - 1; j++) {
      animations.push({
        type: 'compare',
        indices: [j, j + 1]
      })
      
      if (array[j] > array[j + 1]) {
        animations.push({
          type: 'swap',
          indices: [j, j + 1],
          newArray: [...array]
        })
        
        const temp = array[j]
        array[j] = array[j + 1]
        array[j + 1] = temp
        
        swapped = true
      }
    }
    
    animations.push({
      type: 'sorted',
      indices: [n - i - 1]
    })
    
    if (!swapped) break
  }
  
  animations.push({
    type: 'sorted',
    indices: [0]
  })
  
  return animations
}
