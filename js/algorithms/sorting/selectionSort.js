// Selection Sort Algorithm

import { BaseSort } from './baseSort.js';

export class SelectionSort extends BaseSort {
    async sort() {
        this.startTimer();
        this.reset();

        const n = this.array.length;

        for (let i = 0; i < n - 1; i++) {
            let minIndex = i;

            // Find minimum element in remaining array
            for (let j = i + 1; j < n; j++) {
                await this.checkPause();

                if (this.compare(minIndex, j)) {
                    minIndex = j;
                }
            }

            // Swap if needed
            if (minIndex !== i) {
                this.swap(i, minIndex);
            }
        }

        this.recordStep(-1, -1, 'complete');
        this.stopTimer();
        return this.getStats();
    }

    getAlgorithmName() {
        return 'Selection Sort';
    }

    getComplexity() {
        return {
            best: 'O(n²)',
            average: 'O(n²)',
            worst: 'O(n²)',
            space: 'O(1)'
        };
    }
}