# Report byte budget performance

The Markdown formatter tracks UTF-8 bytes as it appends each report fragment. It preserves the heading, findings, omission notice, and existing byte-budget behavior.

Eight alternating runs on Intel macOS with Kujo 1.10.0 formatted 8,000 synthetic findings into a 511,337-byte report. The median fell from 2,071.13 ms to 1,467.06 ms, a 29.2% reduction. The reports matched for all twelve tested budgets, including empty results and multibyte content. The smaller 640-finding workload had overlapping timings and a smaller median reduction. The full local `scripts/validate.sh` gate passed on Kujo 1.10.0.
