// Base Search Class - Abstract class for all searching algorithms

import { StepRecorder } from '../../utils/stepRecorder.js';

export class BaseSearch {
    constructor(array, stepRecorder = null) {
        if (this.constructor === BaseSearch) {
            throw new Error('BaseSearch is an abstract class. Cannot instantiate directly.');
        }

        this.originalArray = [...array];
        this.array = [...array];
        this.stepRecorder = stepRecorder || new StepRecorder();
        this.comparisons = 0;
        this.startTime = null;
        this.endTime = null;
    }

    // Main search method - must be implemented by child
    async search(target) {
        throw new Error('search() method must be implemented by child class');
    }

    // Compare element at index with target
    compareAtIndex(index, target) {
        this.comparisons++;
        this.recordStep(index, -1, 'compare');
        return this.array[index] === target;
    }

    // Record current step
    recordStep(index, compareIndex2 = -1, operation = 'compare') {
        if (this.stepRecorder) {
            this.stepRecorder.record(this.array, index, compareIndex2, operation);
        }
    }

    // Record found step
    recordFound(index) {
        if (this.stepRecorder) {
            this.stepRecorder.record(this.array, index, -1, 'found');
        }
    }

    // Get current array
    getArray() {
        return [...this.array];
    }

    // Reset search
    reset() {
        this.array = [...this.originalArray];
        this.comparisons = 0;

        if (this.stepRecorder) {
            this.stepRecorder.clear();
            this.recordStep(-1, -1, 'init');
        }
    }

    // Start timing
    startTimer() {
        this.startTime = performance.now();
    }

    // Stop timing
    stopTimer() {
        this.endTime = performance.now();
    }

    // Get duration
    getDuration() {
        if (this.startTime === null) return 0;
        const end = this.endTime || performance.now();
        return end - this.startTime;
    }

    // Get statistics
    getStats() {
        return {
            comparisons: this.comparisons,
            duration: this.getDuration(),
            steps: this.stepRecorder ? this.stepRecorder.getStepCount() : 0,
            arraySize: this.array.length,
            algorithmName: this.getAlgorithmName()
        };
    }

    // Get algorithm name
    getAlgorithmName() {
        return 'Base Search';
    }

    // Get steps
    getSteps() {
        return this.stepRecorder ? this.stepRecorder.getAllSteps() : [];
    }

    // Check if array is sorted (for binary search requirement)
    isSorted() {
        for (let i = 0; i < this.array.length - 1; i++) {
            if (this.array[i] > this.array[i + 1]) {
                return false;
            }
        }
        return true;
    }

    // Sort array (for binary search)
    sortArray() {
        this.array.sort((a, b) => a - b);
        this.recordStep(-1, -1, 'sorted');
    }

    // Delay utility
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}