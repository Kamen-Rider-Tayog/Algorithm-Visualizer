// Sort Controller - Handles sorting UI interactions

import { getVisualizer } from '../visualizer.js';
import { generateRandomArray } from '../utils/arrayUtils.js';
import { DEFAULT_ARRAY_SIZE, SPEED_PRESETS, SPEED_LABELS, DEFAULT_SPEED_LEVEL } from '../utils/constants.js';
import { soundEffects } from '../utils/soundEffects.js';
import { BubbleSort } from '../algorithms/sorting/bubbleSort.js';
import { SelectionSort } from '../algorithms/sorting/selectionSort.js';
import { InsertionSort } from '../algorithms/sorting/insertionSort.js';
import { MergeSort } from '../algorithms/sorting/mergeSort.js';
import { QuickSort } from '../algorithms/sorting/quickSort.js';
import { HeapSort } from '../algorithms/sorting/heapSort.js';
import { BogoSort } from '../algorithms/sorting/bogoSort.js';

export class SortController {
    constructor() {
        this.visualizer = getVisualizer();
        this.currentArray = [];
        this.currentSort = null;
        this.isSorting = false;
        this.speedLevel = DEFAULT_SPEED_LEVEL;
        this.speedMs = SPEED_PRESETS[this.speedLevel];

        this.init();
    }

    init() {
        this.generateNewArray();
        this.setupEventListeners();
    }

    setupEventListeners() {
        const randomizeBtn = document.getElementById('randomizeBtn');
        const startBtn = document.getElementById('startBtn');
        const stopBtn = document.getElementById('stopBtn');
        const algorithmSelect = document.getElementById('algorithmSelect');
        const speedSlider = document.getElementById('speedSlider');
        const speedLabel = document.getElementById('speedLabel');
        const arraySizeSlider = document.getElementById('arraySizeSlider');
        const arraySizeValue = document.getElementById('arraySizeValue');
        const soundToggle = document.getElementById('soundToggle');
        const themeToggle = document.getElementById('themeToggle');

        if (randomizeBtn) {
            randomizeBtn.addEventListener('click', () => this.generateNewArray());
        }

        if (startBtn) {
            startBtn.addEventListener('click', () => this.startSorting());
        }

        if (stopBtn) {
            stopBtn.addEventListener('click', () => this.stopSorting());
        }

        if (algorithmSelect) {
            algorithmSelect.addEventListener('change', () => this.onAlgorithmChange());
        }

        if (speedSlider) {
            speedSlider.addEventListener('input', (e) => {
                this.speedLevel = parseInt(e.target.value);
                this.speedMs = SPEED_PRESETS[this.speedLevel];
                if (speedLabel) speedLabel.textContent = SPEED_LABELS[this.speedLevel];
                this.visualizer.setSpeed(this.speedMs);
            });
        }

        if (arraySizeSlider) {
            arraySizeSlider.addEventListener('input', (e) => {
                const size = parseInt(e.target.value);
                if (arraySizeValue) arraySizeValue.textContent = size;
                this.generateNewArray(size);
            });
        }

        if (soundToggle) {
            soundToggle.addEventListener('change', (e) => {
                this.visualizer.setSoundEnabled(e.target.checked);
            });
        }

        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }
    }

    generateNewArray(size = null) {
        if (this.isSorting) {
            this.stopSorting();
        }

        const arraySize = size || parseInt(document.getElementById('arraySizeSlider')?.value || DEFAULT_ARRAY_SIZE);
        this.currentArray = generateRandomArray(arraySize);
        this.visualizer.setArray(this.currentArray);

        // Resume audio context on user interaction
        soundEffects.resumeAudio();
    }

    async startSorting() {
        if (this.isSorting) return;

        const algorithmName = document.getElementById('algorithmSelect').value;
        const SortClass = this.getSortClass(algorithmName);

        if (!SortClass) {
            console.error('Unknown algorithm:', algorithmName);
            return;
        }

        // Check size limit for Bogo Sort - Limit to 5
        if (algorithmName === 'bogo' && this.currentArray.length > 5) {
            this.showPopup('Bogo Sort only works with array size 5 or less! Please reduce array size using the slider.', 'error');
            return;
        }

        this.isSorting = true;

        // Create sort instance with step recording
        this.currentSort = new SortClass(this.currentArray);

        // Get steps by running sort (without animation)
        const steps = await this.collectSteps(this.currentSort);

        // Get final sorted array
        const sortedArray = this.currentSort.getArray();

        // Animate the collected steps
        if (steps && steps.length > 0) {
            this.visualizer.animateSteps(steps, this.speedMs, () => {
                this.isSorting = false;
                this.displayStats(this.currentSort.getStats());
                this.visualizer.markSortedComplete(sortedArray);
            }, sortedArray);
        } else {
            this.isSorting = false;
        }
    }

    async collectSteps(sortInstance) {
        // Run sort to collect steps
        await sortInstance.sort();
        return sortInstance.getSteps();
    }

    stopSorting() {
        this.visualizer.stopAnimation();
        this.isSorting = false;

        if (this.currentSort) {
            this.currentSort.pause();
        }
    }

    onAlgorithmChange() {
        const algorithmName = document.getElementById('algorithmSelect').value;
        const arraySizeSlider = document.getElementById('arraySizeSlider');
        const sizeWarning = document.getElementById('sizeWarning');

        if (algorithmName === 'bogo') {
            if (arraySizeSlider) {
                const currentSize = parseInt(arraySizeSlider.value);
                arraySizeSlider.max = '5';
                if (currentSize > 5) {
                    arraySizeSlider.value = '5';
                    document.getElementById('arraySizeValue').textContent = '5';
                    this.generateNewArray(5);
                }
            }
            if (sizeWarning) {
                sizeWarning.style.display = 'inline';
                sizeWarning.textContent = '⚠️ Bogo Sort max size is 5';
            }
        } else {
            if (arraySizeSlider) {
                arraySizeSlider.max = '50';
            }
            if (sizeWarning) sizeWarning.style.display = 'none';
        }

        if (!this.isSorting) {
            this.visualizer.setArray(this.currentArray);
        }
    }

    getSortClass(algorithmName) {
        const classes = {
            'bubble': BubbleSort,
            'selection': SelectionSort,
            'insertion': InsertionSort,
            'merge': MergeSort,
            'quick': QuickSort,
            'heap': HeapSort,
            'bogo': BogoSort
        };

        return classes[algorithmName];
    }

    displayStats(stats) {
        console.log('Sorting complete:', stats);

        let message = `${stats.algorithmName} completed!\nComparisons: ${stats.comparisons}\nSwaps: ${stats.swaps}\nDuration: ${stats.duration.toFixed(2)}ms`;

        // Add attempts for Bogo Sort
        if (stats.attempts) {
            message += `\nAttempts: ${stats.attempts.toLocaleString()}`;
        }

        this.showPopup(message, 'success');
    }

    showPopup(message, type = 'info') {
        const resultDiv = document.getElementById('searchResult');
        if (resultDiv) {
            resultDiv.innerHTML = message.replace(/\n/g, '<br>');
            resultDiv.className = `result ${type}`;

            setTimeout(() => {
                if (resultDiv.innerHTML === message.replace(/\n/g, '<br>')) {
                    resultDiv.innerHTML = '';
                    resultDiv.className = 'result';
                }
            }, 5000);
        }
    }

    toggleTheme() {
        const body = document.body;
        const currentTheme = body.getAttribute('data-theme');
        const themeToggle = document.getElementById('themeToggle');

        if (currentTheme === 'dark') {
            body.setAttribute('data-theme', 'light');
            if (themeToggle) themeToggle.textContent = 'Dark Mode';
        } else {
            body.setAttribute('data-theme', 'dark');
            if (themeToggle) themeToggle.textContent = 'Light Mode';
        }

        // Redraw canvas with new theme colors
        this.visualizer.draw();
    }
}