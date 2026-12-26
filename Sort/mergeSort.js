function mergeSort(arr) {
  if (arr.length < 2) {
    return arr;
  }
  let mid = Math.floor(arr.length / 2);
  const leftArray = arr.slice(0, mid);
  const rightArray = arr.slice(mid);

  return merge(mergeSort(leftArray), mergeSort(rightArray));
}

function merge(leftArray, rightArray) {
  const sortedArray = [];
  while (leftArray.length && rightArray.length) {
    if (leftArray[0] <= rightArray[0]) {
      sortedArray.push(leftArray.shift());
    } else {
      sortedArray.push(rightArray.shift());
    }
  }
  return [...sortedArray, ...leftArray, ...rightArray];
}

const arr = [-2, 7, 2, -1, 5];
console.log(mergeSort(arr));

// Quick sort

// Best case: O(n log n) time, when the pivot splits the array into halves.
// Average case: O(n log n) time.
// Worst case: O(n²) time, when the pivot is always the smallest or largest, such as with an already sorted array.
// Space: O(n) in the best and average cases, O(n²) in the worst case, because of the left and right arrays.

// Merge sort

// Best, average and worst case: O(n log n) time, because it always splits in the middle.
// Space: O(n).

// Merge sort and quick sort

// n = number of elements in the array. For [3,1,4,2], n = 4.
// log n = how many times you can halve n until you reach 1. For n = 4, that's 2.

// Merge sort

// Idea: split the array in the middle until each part has one element, then merge the parts in sorted order.

// [3,1,4,2]
// split  →  [3,1]      [4,2]
// split  →  [3] [1]    [4] [2]
// merge  →  [1,3]      [2,4]
// merge  →  [1,2,3,4]
// Time: O(n log n) in all cases. There are log n merge levels, and each processes n elements.
// Space: O(n).
// Quick sort

// Idea: pick a pivot (here the last element), put smaller values on its left and the rest on its right, then sort each side.

// [3,1,4,2]   pivot 2  →  [1]  2  [3,4]
// [3,4]       pivot 4  →  [3]  4  []
// result               →  [1,2,3,4]
// Time: O(n log n) in the best and average case. O(n²) in the worst case, when the pivot is always the smallest or largest.
// Space (new left and right arrays): O(n) in the best and average case, O(n²) in the worst case.
// Space (in-place version): O(log n) on average, O(n) in the worst case.
// Key difference

// Merge sort does the main work while merging. Quick sort does the main work while splitting.
