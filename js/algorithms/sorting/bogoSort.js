// Bogo Sort Algorithm (also known as Monkey Sort, Random Sort)
// WARNING: This algorithm is extremely inefficient for larger arrays!
// LIMITED TO ARRAY SIZE 5 OR LESS for practical use.

import { BaseSort } from './baseSort.js';

export class BogoSort extends BaseSort {
    async sort() {
        this.startTimer();
        this.reset();

        let attempts = 0;
        const maxAttempts = 10000; // Safety limit for size 5 (5! = 120)

        // Check if array size is reasonable
        if (this.array.length > 5) {
            console.warn('Bogo Sort is only recommended for arrays of size 5 or less');
            this.showSizeWarning();
            return this.getStats();
        }

        // Keep shuffling until array is sorted
        while (!this.isSorted() && attempts < maxAttempts) {
            await this.checkPause();

            // Randomly shuffle the array
            this.randomShuffle();
            attempts++;

            // Record step for visualization
            this.recordStep(-1, -1, 'shuffle');

            // Small delay to make visualization watchable
            await this.delay(10);
        }

        this.recordStep(-1, -1, 'complete');
        this.stopTimer();

        const stats = this.getStats();
        stats.attempts = attempts;

        return stats;
    }

    // Fisher-Yates shuffle algorithm
    randomShuffle() {
        for (let i = this.array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            this.swap(i, j);
        }
    }

    showSizeWarning() {
        const resultDiv = document.getElementById('searchResult');
        if (resultDiv) {
            resultDiv.innerHTML = '⚠️ Bogo Sort only works with array size 5 or less! Please reduce array size.';
            resultDiv.className = 'result error';

            setTimeout(() => {
                if (resultDiv.innerHTML.includes('Bogo Sort only works')) {
                    resultDiv.innerHTML = '';
                    resultDiv.className = 'result';
                }
            }, 5000);
        }
    }

    getAlgorithmName() {
        return 'Bogo Sort';
    }

    getStats() {
        const stats = super.getStats();
        stats.attempts = this.attempts || 0;
        return stats;
    }

    getComplexity() {
        return {
            best: 'O(n)',
            average: 'O((n+1)!)',
            worst: 'O(∞)',
            space: 'O(1)',
            note: '⚠️ Limited to array size 5 or less'
        };
    }
}