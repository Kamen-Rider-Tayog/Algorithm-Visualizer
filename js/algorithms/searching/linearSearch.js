// Linear Search Algorithm

import { BaseSearch } from './baseSearch.js';

export class LinearSearch extends BaseSearch {
    async search(target) {
        this.startTimer();
        this.reset();

        let foundIndex = -1;

        for (let i = 0; i < this.array.length; i++) {
            await this.delay(1); // Small delay for visualization

            if (this.compareAtIndex(i, target)) {
                foundIndex = i;
                this.recordFound(i);
                break;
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
        return 'Linear Search';
    }

    getComplexity() {
        return {
            best: 'O(1)',
            average: 'O(n)',
            worst: 'O(n)',
            space: 'O(1)'
        };
    }
}