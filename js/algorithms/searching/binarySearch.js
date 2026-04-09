// Binary Search Algorithm (requires sorted array)

import { BaseSearch } from './baseSearch.js';

export class BinarySearch extends BaseSearch {
    async search(target) {
        this.startTimer();
        this.reset();

        // Binary search requires sorted array
        if (!this.isSorted()) {
            console.warn('Array is not sorted. Binary search requires sorted array.');
            this.sortArray();
            this.recordStep(-1, -1, 'sorted');
        }

        let left = 0;
        let right = this.array.length - 1;
        let foundIndex = -1;

        while (left <= right) {
            await this.delay(1); // Small delay for visualization

            const mid = Math.floor((left + right) / 2);

            this.recordStep(mid, -1, 'compare');
            this.comparisons++;

            if (this.array[mid] === target) {
                foundIndex = mid;
                this.recordFound(mid);
                break;
            } else if (this.array[mid] < target) {
                left = mid + 1;
                this.recordStep(mid, left, 'moveRight');
            } else {
                right = mid - 1;
                this.recordStep(mid, right, 'moveLeft');
            }
        }

        this.recordStep(foundIndex, -1, foundIndex !== -1 ? 'found' : 'notFound');
        this.stopTimer();

        return {
            found: foundIndex !== -1,
            index: foundIndex,
            value: target,
            comparisons: this.comparisons,
            stats: this.getStats()
        };
    }

    getAlgorithmName() {
        return 'Binary Search';
    }

    getComplexity() {
        return {
            best: 'O(1)',
            average: 'O(log n)',
            worst: 'O(log n)',
            space: 'O(1)'
        };
    }

    // Override to ensure array is sorted before search
    setArray(array) {
        this.originalArray = [...array];
        this.array = [...array];
        if (!this.isSorted()) {
            this.sortArray();
        }
    }
}