# 🚀 Smart Order Router – Two Venue Matching

Finds two venues whose shares sum exactly to a target order size.

---

## 📌 Problem

Input:
- `venues`: positive integers (shares per venue)
- `target`: desired shares

Output:
- Two indices `[i, j]` where
  `venues[i] + venues[j] = target`
- `[]` if none exist

Works with very large datasets (millions).

---

## 🧠 Approach

**Naive — O(n²)**
- Checks all pairs
- Baseline for correctness

**Optimized — O(n)**
- Hash Map lookup
- Scales to millions
- Production-ready

---

## 📊 Benchmark

5,000,000 venues

Naive: impractical
Optimized: ~100 ms


---

## ▶️ Run

```bash
npm install
npm run build
npm run benchmark
```

---

## 💼 Highlights

- Algorithmic efficiency
- Scalable design
- TypeScript implementation
- Fintech-relevant logic
