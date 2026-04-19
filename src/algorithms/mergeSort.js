export const mergeSort = (arr) => {
  const animations = []
  const array = [...arr]
  
  const merge = (arr, left, mid, right) => {
    const leftArr = arr.slice(left, mid + 1)
    const rightArr = arr.slice(mid + 1, right + 1)
    
    let i = 0, j = 0, k = left
    
    while (i < leftArr.length && j < rightArr.length) {
      animations.push({
        type: 'compare',
        indices: [left + i, mid + 1 + j]
      })
      
      if (leftArr[i] <= rightArr[j]) {
        arr[k] = leftArr[i]
        animations.push({
          type: 'swap',
          indices: [k, left + i],
          newArray: [...arr]
        })
        i++
      } else {
        arr[k] = rightArr[j]
        animations.push({
          type: 'swap',
          indices: [k, mid + 1 + j],
          newArray: [...arr]
        })
        j++
      }
      k++
    }
    
    while (i < leftArr.length) {
      arr[k] = leftArr[i]
      animations.push({
        type: 'swap',
        indices: [k, left + i],
        newArray: [...arr]
      })
      i++
      k++
    }
    
    while (j < rightArr.length) {
      arr[k] = rightArr[j]
      animations.push({
        type: 'swap',
        indices: [k, mid + 1 + j],
        newArray: [...arr]
      })
      j++
      k++
    }
  }
  
  const mergeSortHelper = (arr, left, right) => {
    if (left >= right) return
    
    const mid = Math.floor((left + right) / 2)
    mergeSortHelper(arr, left, mid)
    mergeSortHelper(arr, mid + 1, right)
    merge(arr, left, mid, right)
  }
  
  mergeSortHelper(array, 0, array.length - 1)
  
  for (let i = 0; i < array.length; i++) {
    animations.push({
      type: 'sorted',
      indices: [i]
    })
  }
  
  return animations
}
