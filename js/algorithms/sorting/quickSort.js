// Quick Sort Algorithm

import { BaseSort } from './baseSort.js';

export class QuickSort extends BaseSort {
    async sort() {
        this.startTimer();
        this.reset();

        await this.quickSort(0, this.array.length - 1);

        this.recordStep(-1, -1, 'complete');
        this.stopTimer();
        return this.getStats();
    }

    async quickSort(low, high) {
        if (low < high) {
            const pivotIndex = await this.partition(low, high);

            await this.quickSort(low, pivotIndex - 1);
            await this.quickSort(pivotIndex + 1, high);
        }
    }

    async partition(low, high) {
        const pivot = this.array[high];
        let i = low - 1;

        for (let j = low; j < high; j++) {
            await this.checkPause();

            if (this.compareWith(j, high, (a, b) => a <= b)) {
                i++;
                this.swap(i, j);
            }
        }

        this.swap(i + 1, high);
        return i + 1;
    }

    // Custom compare for quick sort (<= instead of >)
    compareWith(index1, index2, condition) {
        this.comparisons++;
        this.recordStep(index1, index2, 'compare');
        return condition(this.array[index1], this.array[index2]);
    }

    getAlgorithmName() {
        return 'Quick Sort';
    }

    getComplexity() {
        return {
            best: 'O(n log n)',
            average: 'O(n log n)',
            worst: 'O(n²)',
            space: 'O(log n)'
        };
    }
}