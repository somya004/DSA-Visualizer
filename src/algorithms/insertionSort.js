export const insertionSort = (arr) => {
  const animations = []
  const array = [...arr]
  const n = array.length

  animations.push({
    type: 'sorted',
    indices: [0]
  })

  for (let i = 1; i < n; i++) {
    const key = array[i]
    let j = i - 1
    
    animations.push({
      type: 'compare',
      indices: [i, j]
    })
    
    while (j >= 0 && array[j] > key) {
      animations.push({
        type: 'compare',
        indices: [j, j + 1]
      })
      
      animations.push({
        type: 'swap',
        indices: [j, j + 1],
        newArray: [...array]
      })
      
      array[j + 1] = array[j]
      j--
    }
    
    array[j + 1] = key
    
    animations.push({
      type: 'swap',
      indices: [j + 1, i],
      newArray: [...array]
    })
    
    for (let k = 0; k <= i; k++) {
      animations.push({
        type: 'sorted',
        indices: [k]
      })
    }
  }
  
  return animations
}
