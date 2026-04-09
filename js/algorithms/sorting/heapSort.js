// Heap Sort Algorithm

import { BaseSort } from './baseSort.js';

export class HeapSort extends BaseSort {
    async sort() {
        this.startTimer();
        this.reset();

        const n = this.array.length;

        // Build max heap
        for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
            await this.heapify(n, i);
        }

        // Extract elements from heap one by one
        for (let i = n - 1; i > 0; i--) {
            await this.checkPause();

            // Move current root to end
            this.swap(0, i);

            // Call max heapify on the reduced heap
            await this.heapify(i, 0);
        }

        this.recordStep(-1, -1, 'complete');
        this.stopTimer();
        return this.getStats();
    }

    async heapify(n, rootIndex) {
        let largest = rootIndex;
        const left = 2 * rootIndex + 1;
        const right = 2 * rootIndex + 2;

        await this.checkPause();

        // If left child is larger than root
        if (left < n && this.array[left] > this.array[largest]) {
            largest = left;
        }

        // If right child is larger than largest so far
        if (right < n && this.array[right] > this.array[largest]) {
            largest = right;
        }

        // If largest is not root
        if (largest !== rootIndex) {
            this.swap(rootIndex, largest);

            // Recursively heapify the affected sub-tree
            await this.heapify(n, largest);
        }
    }

    getAlgorithmName() {
        return 'Heap Sort';
    }

    getComplexity() {
        return {
            best: 'O(n log n)',
            average: 'O(n log n)',
            worst: 'O(n log n)',
            space: 'O(1)'
        };
    }
}