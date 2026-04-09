// Insertion Sort Algorithm

import { BaseSort } from './baseSort.js';

export class InsertionSort extends BaseSort {
    async sort() {
        this.startTimer();
        this.reset();

        const n = this.array.length;

        for (let i = 1; i < n; i++) {
            let j = i;

            // Record the key value being considered
            this.recordStep(j, j - 1, 'compare');

            // Move elements greater than key one position ahead
            while (j > 0 && this.array[j] < this.array[j - 1]) {
                await this.checkPause();

                // Use swap instead of setValue to trigger sound
                this.swap(j, j - 1);
                j--;
            }
        }

        this.recordStep(-1, -1, 'complete');
        this.stopTimer();
        return this.getStats();
    }

    getAlgorithmName() {
        return 'Insertion Sort';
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