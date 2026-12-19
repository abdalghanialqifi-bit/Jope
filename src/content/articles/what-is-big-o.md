---
title: "What Big-O notation actually tells you"
description: "A plain explanation of how Big-O describes growth, and what it leaves out."
topic: algorithms-data-structures
date: 2026-11-01
---

Big-O notation describes how the cost of an algorithm grows as its input grows. It is about the **shape** of growth, not the exact running time.

## Growth, not seconds

If an algorithm takes time proportional to `n`, doubling the input roughly doubles the work. If it is proportional to `n²`, doubling the input roughly quadruples it.

## What it leaves out

Big-O ignores constant factors and small inputs. Two algorithms with the same Big-O can still differ a lot in practice, so measure when performance matters.

```python
def contains(items, target):
    for item in items:   # runs at most n times
        if item == target:
            return True
    return False
```

This function is O(n): in the worst case it checks every item once.
