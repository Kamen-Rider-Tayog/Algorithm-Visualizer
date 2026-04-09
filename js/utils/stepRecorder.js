// Step Recorder - Records each step of algorithm execution for animation

export class StepRecorder {
    constructor() {
        this.steps = [];
        this.currentStep = 0;
        this.isRecording = true;
        this.maxSteps = 10000;
    }

    // Record a single step
    record(array, compareIndex1 = -1, compareIndex2 = -1, operation = 'compare') {
        if (!this.isRecording) return;

        // Prevent too many steps
        if (this.steps.length >= this.maxSteps) {
            console.warn('Max steps reached, stopping recording');
            this.isRecording = false;
            return;
        }

        const step = {
            array: [...array],
            compareIndex1: compareIndex1,
            compareIndex2: compareIndex2,
            operation: operation,
            stepNumber: this.steps.length
        };

        this.steps.push(step);
    }

    // Clear all recorded steps
    clear() {
        this.steps = [];
        this.currentStep = 0;
        this.isRecording = true;
    }

    // Get total number of steps
    getStepCount() {
        return this.steps.length;
    }

    // Get a specific step
    getStep(index) {
        if (index >= 0 && index < this.steps.length) {
            return this.steps[index];
        }
        return null;
    }

    // Get all steps
    getAllSteps() {
        return this.steps;
    }

    // Check if there are steps
    hasSteps() {
        return this.steps.length > 0;
    }

    // Stop recording
    stopRecording() {
        this.isRecording = false;
    }

    // Start recording
    startRecording() {
        this.isRecording = true;
    }

    // Get step at current position and advance
    nextStep() {
        if (this.currentStep < this.steps.length) {
            const step = this.steps[this.currentStep];
            this.currentStep++;
            return step;
        }
        return null;
    }

    // Reset to beginning
    resetPosition() {
        this.currentStep = 0;
    }

    // Get progress (0 to 1)
    getProgress() {
        if (this.steps.length === 0) return 0;
        return this.currentStep / this.steps.length;
    }
}

// Simple step recorder without class (for functional approach)
export function createStepRecorder() {
    const steps = [];
    let isRecording = true;

    return {
        record: (array, idx1 = -1, idx2 = -1, op = 'compare') => {
            if (!isRecording) return;
            steps.push({
                array: [...array],
                compareIndex1: idx1,
                compareIndex2: idx2,
                operation: op
            });
        },
        clear: () => {
            steps.length = 0;
            isRecording = true;
        },
        getSteps: () => steps,
        getCount: () => steps.length,
        stop: () => { isRecording = false; },
        start: () => { isRecording = true; }
    };
}