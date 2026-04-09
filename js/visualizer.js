// Visualizer - Handles canvas drawing and animation

import { COLORS, CANVAS_WIDTH, CANVAS_HEIGHT, MAX_VALUE } from './utils/constants.js';
import { soundEffects } from './utils/soundEffects.js';

class Visualizer {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.array = [];
        this.animationInterval = null;
        this.isAnimating = false;
        this.currentSteps = [];
        this.currentStepIndex = 0;
        this.speedMs = 50;
        this.onAnimationComplete = null;
        this.soundEnabled = true;
        this.isSortedComplete = false;
        this.finalSortedArray = null;

        // Set canvas dimensions
        this.canvas.width = CANVAS_WIDTH;
        this.canvas.height = CANVAS_HEIGHT;
    }

    // Set array to visualize
    setArray(array) {
        this.array = [...array];
        this.isSortedComplete = false;
        this.finalSortedArray = null;
        this.draw();
    }

    // Mark sorting as complete and show all green
    markSortedComplete(sortedArray) {
        this.isSortedComplete = true;
        this.finalSortedArray = [...sortedArray];
        this.array = [...sortedArray];
        this.draw();
    }

    // Draw the current array
    draw(highlightIndex1 = -1, highlightIndex2 = -1, foundIndex = -1) {
        if (!this.ctx) return;

        const width = this.canvas.width;
        const height = this.canvas.height;
        const barWidth = width / this.array.length;

        // Clear canvas
        this.ctx.clearRect(0, 0, width, height);

        // Draw each bar
        for (let i = 0; i < this.array.length; i++) {
            const barHeight = (this.array[i] / MAX_VALUE) * height;
            const x = i * barWidth;
            const y = height - barHeight;

            // Choose color
            let color = COLORS.NORMAL;

            if (foundIndex === i) {
                color = COLORS.FOUND;
            } else if (highlightIndex1 === i || highlightIndex2 === i) {
                color = COLORS.COMPARING;
            } else if (this.isSortedComplete) {
                color = COLORS.SORTED;
            }

            this.ctx.fillStyle = color;
            this.ctx.fillRect(x, y, barWidth - 1, barHeight);

            // Draw value text for larger screens
            if (width > 600 && barWidth > 15) {
                this.ctx.fillStyle = this.getContrastColor();
                this.ctx.font = '10px monospace';
                this.ctx.fillText(this.array[i], x + barWidth / 3, y - 2);
            }
        }
    }

    getContrastColor() {
        const isDark = document.body.getAttribute('data-theme') === 'dark';
        return isDark ? '#eee' : '#333';
    }

    // Animate a sequence of steps
    animateSteps(steps, speedMs = 50, onComplete = null, sortedArray = null) {
        this.stopAnimation();

        if (!steps || steps.length === 0) {
            console.warn('No steps to animate');
            if (onComplete) onComplete();
            return;
        }

        this.currentSteps = steps;
        this.currentStepIndex = 0;
        this.speedMs = speedMs;
        this.onAnimationComplete = onComplete;
        this.isAnimating = true;
        this.finalSortedArray = sortedArray;
        this.isSortedComplete = false;

        this.animationInterval = setInterval(() => {
            this.animateNextStep();
        }, this.speedMs);
    }

    // Animate the next step
    animateNextStep() {
        if (!this.isAnimating) return;

        if (this.currentStepIndex >= this.currentSteps.length) {
            this.stopAnimation();

            // Play completion sound
            if (this.soundEnabled) {
                soundEffects.playCompleteSound();
            }

            // Mark as sorted complete - ALL bars turn green
            if (this.finalSortedArray) {
                this.isSortedComplete = true;
                this.array = [...this.finalSortedArray];
                this.draw();
            }

            if (this.onAnimationComplete) {
                this.onAnimationComplete();
            }
            return;
        }

        const step = this.currentSteps[this.currentStepIndex];
        this.array = [...step.array];
        this.draw(step.compareIndex1, step.compareIndex2);

        // Play sounds based on operation
        if (this.soundEnabled) {
            if (step.operation === 'compare') {
                soundEffects.playCompareSound();
            } else if (step.operation === 'swap' || step.operation === 'set' || step.operation === 'merge') {
                soundEffects.playSwapSound();
            }
        }

        this.currentStepIndex++;
    }

    // Stop animation
    stopAnimation() {
        if (this.animationInterval) {
            clearInterval(this.animationInterval);
            this.animationInterval = null;
        }
        this.isAnimating = false;
    }

    // Update animation speed
    setSpeed(speedMs) {
        this.speedMs = speedMs;

        // If animating, restart with new speed
        if (this.isAnimating) {
            const wasAnimating = this.isAnimating;
            const savedSteps = this.currentSteps;
            const savedIndex = this.currentStepIndex;

            this.stopAnimation();

            if (wasAnimating && savedSteps.length > 0) {
                this.currentSteps = savedSteps;
                this.currentStepIndex = savedIndex;
                this.isAnimating = true;
                this.animationInterval = setInterval(() => {
                    this.animateNextStep();
                }, this.speedMs);
            }
        }
    }

    setSoundEnabled(enabled) {
        this.soundEnabled = enabled;
        if (enabled) {
            soundEffects.enable();
        } else {
            soundEffects.disable();
        }
    }

    // Show search result visually
    showSearchResult(foundIndex, searchSteps = []) {
        if (searchSteps.length > 0) {
            this.animateSteps(searchSteps, this.speedMs, () => {
                if (foundIndex !== -1) {
                    this.draw(-1, -1, foundIndex);
                    if (this.soundEnabled) {
                        soundEffects.playFoundSound();
                    }
                } else if (this.soundEnabled) {
                    soundEffects.playNotFoundSound();
                }
            });
        } else if (foundIndex !== -1) {
            this.draw(-1, -1, foundIndex);
            if (this.soundEnabled) {
                soundEffects.playFoundSound();
            }
        } else if (this.soundEnabled) {
            soundEffects.playNotFoundSound();
        }
    }
}

// Create singleton instance
let visualizerInstance = null;

export function getVisualizer(canvasId = 'canvas') {
    if (!visualizerInstance) {
        visualizerInstance = new Visualizer(canvasId);
    }
    return visualizerInstance;
}