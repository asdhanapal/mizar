# Website speed study (draft data)

Measured 2026-09-20 with Lighthouse (run locally in Chrome), mobile profile, homepage only, one run per site.
37 sites measured.

| # | Site | Score | LCP | TBT | CLS | Page weight | Chrome user data |
|---|---|---|---|---|---|---|---|
| 1 | bighelpers.in | 100 | 1.2s | 0 ms | 0.041 | 0.4 MB | not enough data |
| 2 | appwizards.in | 94 | 2.8s | 109 ms | 0 | 0.6 MB | not enough data |
| 3 | skandava.com | 92 | 1.0s | 353 ms | 0 | 0.2 MB | not enough data |
| 4 | zethic.com | 92 | 2.2s | 244 ms | 0 | 1.7 MB | not enough data |
| 5 | softwarecrafting.in | 91 | 3.2s | 42 ms | 0 | 0.7 MB | not enough data |
| 6 | radixweb.com | 89 | 2.7s | 177 ms | 0.029 | 0.4 MB | not enough data |
| 7 | gaincafe.com | 88 | 3.4s | 133 ms | 0.002 | 1.7 MB | not enough data |
| 8 | innovairasoftwares.com | 87 | 3.1s | 233 ms | 0.006 | 3.7 MB | not enough data |
| 9 | vasuyashii.com | 86 | 3.5s | 19 ms | 0 | 0.5 MB | not enough data |
| 10 | cssfounder.com | 79 | 4.1s | 94 ms | 0 | 15.8 MB | not enough data |
| 11 | wearetenet.com | 79 | 4.6s | 184 ms | 0 | 0.9 MB | not enough data |
| 12 | conceptinfoway.net | 76 | 3.7s | 0 ms | 0.023 | 0.3 MB | not enough data |
| 13 | techassistant.co.in | 76 | 5.2s | 183 ms | 0 | 0.7 MB | not enough data |
| 14 | oryxus.in | 75 | 6.0s | 165 ms | 0.006 | 0.6 MB | not enough data |
| 15 | zygobit.com | 74 | 3.7s | 197 ms | 0.021 | 4.9 MB | not enough data |
| 16 | aalpha.net | 72 | 2.9s | 550 ms | 0.008 | 1.5 MB | not enough data |
| 17 | nextbraintech.com | 69 | 7.6s | 169 ms | 0.005 | 0.9 MB | not enough data |
| 18 | secuodsoft.com | 68 | 12.0s | 85 ms | 0.034 | 4.4 MB | not enough data |
| 19 | akoode.com | 67 | 9.2s | 228 ms | 0.001 | 1.0 MB | not enough data |
| 20 | wavxsolutions.in | 64 | 5.5s | 63 ms | 0 | 1.2 MB | not enough data |
| 21 | invoidea.com | 64 | 6.6s | 395 ms | 0.077 | 3.8 MB | not enough data |
| 22 | mavanisolution.com | 64 | 8.8s | 95 ms | 0.023 | 2.7 MB | not enough data |
| 23 | ab7solutions.com | 63 | 4.5s | 454 ms | 0 | 1.6 MB | not enough data |
| 24 | darslab.tech | 63 | 6.6s | 193 ms | 0 | 0.8 MB | not enough data |
| 25 | webkul.com | 62 | 10.9s | 6 ms | 0.008 | 26.4 MB | not enough data |
| 26 | duplextech.com | 60 | 15.9s | 57 ms | 0 | 2.3 MB | not enough data |
| 27 | nethues.com | 57 | 7.7s | 163 ms | 0.185 | 3.1 MB | not enough data |
| 28 | wacto.in | 57 | 11.6s | 33 ms | 0 | 6.8 MB | not enough data |
| 29 | albero.in | 57 | 16.1s | 141 ms | 0 | 3.4 MB | not enough data |
| 30 | levitation.in | 56 | 14.7s | 266 ms | 0 | 5.7 MB | not enough data |
| 31 | eservecloud.in | 55 | 27.3s | 36 ms | 0.002 | 5.2 MB | not enough data |
| 32 | digifysoft.in | 51 | 8.9s | 253 ms | 0.002 | 4.7 MB | not enough data |
| 33 | orangemantra.com | 50 | 6.0s | 0 ms | 0.316 | 3.3 MB | not enough data |
| 34 | arobit.com | 46 | 18.6s | 189 ms | 0.163 | 18.8 MB | not enough data |
| 35 | onedatasoftware.com | 45 | 15.1s | 416 ms | 0.039 | 3.6 MB | not enough data |
| 36 | aerobusinesssolutions.com | 37 | 7.5s | 505 ms | 0.154 | 3.5 MB | not enough data |
| 37 | appspine.com | 32 | 15.1s | 1092 ms | 0.072 | 13.5 MB | not enough data |

## Method and limits
- Lab data from one computer and internet connection, mobile profile with simulated throttling. Scores move a few points between runs.
- Homepage only. A site can be fast on its homepage and slow elsewhere.
- "Chrome user data" is what real visitors experience, and exists only for sites with enough traffic.
- LCP = time to the main content, TBT = time the page is unresponsive, CLS = layout jump. Good is roughly LCP under 2.5 s, TBT under 200 ms, CLS under 0.1.
- Measured with more than one run (median kept): skandava.com (3 runs, 2026-09-20).
- Publish the method, link the source, and offer any site a right of reply. Do not attribute intent.
