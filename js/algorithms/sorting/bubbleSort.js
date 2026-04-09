// Bubble Sort Algorithm

import { BaseSort } from './baseSort.js';

export class BubbleSort extends BaseSort {
    async sort() {
        this.startTimer();
        this.reset();

        const n = this.array.length;

        for (let i = 0; i < n - 1; i++) {
            let swapped = false;

            for (let j = 0; j < n - i - 1; j++) {
                await this.checkPause();

                if (this.compare(j, j + 1)) {
                    this.swap(j, j + 1);
                    swapped = true;
                }
            }

            // If no swaps, array is sorted
            if (!swapped) {
                break;
            }
        }

        this.recordStep(-1, -1, 'complete');
        this.stopTimer();
        return this.getStats();
    }

    getAlgorithmName() {
        return 'Bubble Sort';
    }

    getComplexity() {
        return {
            best: 'O(n)',
            average: 'O(n²)',
            worst: 'O(n²)',
            space: 'O(1)'
        };
    }
}