// Merge Sort Algorithm

import { BaseSort } from './baseSort.js';

export class MergeSort extends BaseSort {
    async sort() {
        this.startTimer();
        this.reset();

        // Create a temporary array for merging
        const tempArray = [...this.array];
        await this.mergeSort(0, this.array.length - 1, tempArray);

        this.recordStep(-1, -1, 'complete');
        this.stopTimer();
        return this.getStats();
    }

    async mergeSort(left, right, tempArray) {
        if (left >= right) return;

        const mid = Math.floor((left + right) / 2);

        await this.mergeSort(left, mid, tempArray);
        await this.mergeSort(mid + 1, right, tempArray);
        await this.merge(left, mid, right, tempArray);
    }

    async merge(left, mid, right, tempArray) {
        await this.checkPause();

        // Copy both parts to temp array
        for (let i = left; i <= right; i++) {
            tempArray[i] = this.array[i];
        }

        let i = left;
        let j = mid + 1;
        let k = left;

        // Merge back to original array with swap-like operations for sound
        while (i <= mid && j <= right) {
            await this.checkPause();

            this.recordStep(i, j, 'compare');
            this.comparisons++;

            if (tempArray[i] <= tempArray[j]) {
                // Use swap-like operation to trigger sound
                if (this.array[k] !== tempArray[i]) {
                    this.array[k] = tempArray[i];
                    this.recordStep(k, -1, 'swap');
                }
                i++;
            } else {
                if (this.array[k] !== tempArray[j]) {
                    this.array[k] = tempArray[j];
                    this.recordStep(k, -1, 'swap');
                }
                j++;
            }
            k++;
        }

        // Copy remaining elements
        while (i <= mid) {
            await this.checkPause();
            if (this.array[k] !== tempArray[i]) {
                this.array[k] = tempArray[i];
                this.recordStep(k, -1, 'swap');
            }
            i++;
            k++;
        }

        while (j <= right) {
            await this.checkPause();
            if (this.array[k] !== tempArray[j]) {
                this.array[k] = tempArray[j];
                this.recordStep(k, -1, 'swap');
            }
            j++;
            k++;
        }
    }

    getAlgorithmName() {
        return 'Merge Sort';
    }

    getComplexity() {
        return {
            best: 'O(n log n)',
            average: 'O(n log n)',
            worst: 'O(n log n)',
            space: 'O(n)'
        };
    }
}