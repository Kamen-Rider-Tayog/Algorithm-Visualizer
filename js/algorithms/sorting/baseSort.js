// Base Sort Class - Abstract class for all sorting algorithms

import { StepRecorder } from '../../utils/stepRecorder.js';

export class BaseSort {
    constructor(array, stepRecorder = null) {
        if (this.constructor === BaseSort) {
            throw new Error('BaseSort is an abstract class. Cannot instantiate directly.');
        }

        this.originalArray = [...array];
        this.array = [...array];
        this.stepRecorder = stepRecorder || new StepRecorder();
        this.comparisons = 0;
        this.swaps = 0;
        this.startTime = null;
        this.endTime = null;
        this.isPaused = false;
    }

    // Main sort method - must be implemented by child
    async sort() {
        throw new Error('sort() method must be implemented by child class');
    }

    // Compare two elements
    compare(i, j) {
        this.comparisons++;
        this.recordStep(i, j, 'compare');
        return this.array[i] > this.array[j];
    }

    // Swap two elements
    swap(i, j) {
        if (i === j) return;

        this.swaps++;
        const temp = this.array[i];
        this.array[i] = this.array[j];
        this.array[j] = temp;
        this.recordStep(i, j, 'swap');
    }

    // Record current step
    recordStep(index1, index2, operation = 'compare') {
        if (this.stepRecorder) {
            this.stepRecorder.record(this.array, index1, index2, operation);
        }
    }

    // Get current array
    getArray() {
        return [...this.array];
    }

    // Reset to original array
    reset() {
        this.array = [...this.originalArray];
        this.comparisons = 0;
        this.swaps = 0;
        this.isPaused = false;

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
            swaps: this.swaps,
            duration: this.getDuration(),
            steps: this.stepRecorder ? this.stepRecorder.getStepCount() : 0,
            isSorted: this.isSorted(),
            arraySize: this.array.length,
            algorithmName: this.getAlgorithmName()
        };
    }

    // Check if array is sorted
    isSorted() {
        for (let i = 0; i < this.array.length - 1; i++) {
            if (this.array[i] > this.array[i + 1]) {
                return false;
            }
        }
        return true;
    }

    // Get algorithm name
    getAlgorithmName() {
        return 'Base Sort';
    }

    // Get steps
    getSteps() {
        return this.stepRecorder ? this.stepRecorder.getAllSteps() : [];
    }

    // Pause sorting
    pause() {
        this.isPaused = true;
    }

    // Resume sorting
    resume() {
        this.isPaused = false;
    }

    // Check pause state
    async checkPause() {
        while (this.isPaused) {
            await this.delay(100);
        }
    }

    // Delay utility
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}