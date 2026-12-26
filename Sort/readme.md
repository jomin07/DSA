# Sorting Algorithms

- **n** = number of elements in the array. For `[3,1,4,2]`, n = 4.
- **log n** = how many times you can halve n until you reach 1. For n = 4, that's 2.
- **TC** = time complexity. **SC** = extra space complexity.

## 1. Bubble sort

**Idea:** compare neighbours and swap them if they are in the wrong order. After each pass, the largest remaining value reaches the end.

```
[3,1,4,2]
pass 1  →  [1,3,2,4]
pass 2  →  [1,2,3,4]
pass 3  →  no swaps, stop
```

- **Best TC:** O(n), already sorted, if you stop when a pass makes no swaps
- **Average TC:** O(n²)
- **Worst TC:** O(n²), reverse sorted
- **SC (all cases):** O(1)

## 2. Selection sort

**Idea:** find the smallest value in the unsorted part and swap it to the front.

```
[3,1,4,2]
pass 1  →  [1,3,4,2]
pass 2  →  [1,2,4,3]
pass 3  →  [1,2,3,4]
```

- **Best TC:** O(n²), because it always scans the whole unsorted part
- **Average TC:** O(n²)
- **Worst TC:** O(n²)
- **SC (all cases):** O(1)

## 3. Insertion sort

**Idea:** take one value at a time, shift bigger values right and insert it in its place.

```
[3,1,4,2]
insert 1  →  [1,3,4,2]
insert 4  →  [1,3,4,2]
insert 2  →  [1,2,3,4]
```

- **Best TC:** O(n), already sorted
- **Average TC:** O(n²)
- **Worst TC:** O(n²), reverse sorted
- **SC (all cases):** O(1)

## 4. Merge sort

**Idea:** split in the middle until each part has one element, then merge the parts in sorted order.

```
[3,1,4,2]
split  →  [3,1]      [4,2]
split  →  [3] [1]    [4] [2]
merge  →  [1,3]      [2,4]
merge  →  [1,2,3,4]
```

- **Best TC:** O(n log n)
- **Average TC:** O(n log n)
- **Worst TC:** O(n log n)
- **SC (all cases):** O(n)

It is O(n log n) and not O(log n) because there are log n merge levels and each level processes n elements.

## 5. Quick sort

**Idea:** pick a pivot (here the last element), put smaller values on its left and the rest on its right, then sort each side.

```
[3,1,4,2]   pivot 2  →  [1]  2  [3,4]
[3,4]       pivot 4  →  [3]  4  []
result               →  [1,2,3,4]
```

- **Best TC:** O(n log n), pivot splits into halves
- **Average TC:** O(n log n)
- **Worst TC:** O(n²), pivot is always the smallest or largest
- **SC with new left and right arrays:** best O(n), average O(n), worst O(n²)
- **SC in-place:** best O(log n), average O(log n), worst O(n)

## Quick recap

- Bubble, selection and insertion sort are simple and use O(1) space, but are O(n²) on average.
- Insertion sort works well for small or nearly sorted arrays.
- Merge sort guarantees O(n log n) but needs O(n) space.
- Quick sort is usually fast in practice, but a bad pivot makes it O(n²).
