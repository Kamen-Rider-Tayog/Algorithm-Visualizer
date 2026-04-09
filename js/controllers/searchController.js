// Search Controller - Handles searching UI interactions

import { getVisualizer } from '../visualizer.js';
import { soundEffects } from '../utils/soundEffects.js';
import { LinearSearch } from '../algorithms/searching/linearSearch.js';
import { BinarySearch } from '../algorithms/searching/binarySearch.js';
import { BubbleSort } from '../algorithms/sorting/bubbleSort.js';

export class SearchController {
    constructor(sortController) {
        this.visualizer = getVisualizer();
        this.sortController = sortController;
        this.currentArray = [];

        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        const searchBtn = document.getElementById('searchBtn');
        const sortBeforeSearchBtn = document.getElementById('sortBeforeSearchBtn');
        const searchInput = document.getElementById('searchInput');

        if (searchBtn) {
            searchBtn.addEventListener('click', () => this.performSearch());
        }

        if (sortBeforeSearchBtn) {
            sortBeforeSearchBtn.addEventListener('click', () => this.sortBeforeSearch());
        }

        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.performSearch();
                }
            });
        }
    }

    setArray(array) {
        this.currentArray = [...array];
    }

    async performSearch() {
        const searchInput = document.getElementById('searchInput');
        const searchSelect = document.getElementById('searchSelect');

        if (!searchInput || !searchSelect) return;

        const target = parseInt(searchInput.value);
        const algorithm = searchSelect.value;

        if (isNaN(target)) {
            this.showPopup('Please enter a valid number', 'error');
            return;
        }

        // Stop any ongoing sorting animation
        if (this.sortController && this.sortController.isSorting) {
            this.sortController.stopSorting();
        }

        // Get current array from visualizer
        const arrayToSearch = this.visualizer.array || this.currentArray;

        // Create search instance
        let searchInstance;
        if (algorithm === 'linear') {
            searchInstance = new LinearSearch(arrayToSearch);
        } else {
            searchInstance = new BinarySearch(arrayToSearch);
        }

        // Perform search
        const result = await searchInstance.search(target);

        // Display result
        if (result.found) {
            this.showPopup(`Found ${result.value} at index ${result.index} (${result.comparisons} comparisons)`, 'success');
            this.visualizer.showSearchResult(result.index, searchInstance.getSteps());
        } else {
            this.showPopup(`${target} not found in array (${result.comparisons} comparisons)`, 'error');
            this.visualizer.showSearchResult(-1, searchInstance.getSteps());
        }

        console.log('Search stats:', result.stats);
    }

    async sortBeforeSearch() {
        if (this.sortController && this.sortController.isSorting) {
            this.sortController.stopSorting();
        }

        const arrayToSort = this.visualizer.array || this.currentArray;
        const bubbleSort = new BubbleSort(arrayToSort);

        // Collect steps
        await bubbleSort.sort();
        const steps = bubbleSort.getSteps();
        const sortedArray = bubbleSort.getArray();

        // Animate sorting
        this.visualizer.animateSteps(steps, 30, () => {
            // Update current array reference
            this.currentArray = sortedArray;
            this.visualizer.array = sortedArray;
            // Mark as complete to show all green
            this.visualizer.markSortedComplete(sortedArray);
            this.showPopup('Array sorted for binary search', 'success');

            // Update search input placeholder
            const searchInput = document.getElementById('searchInput');
            if (searchInput) {
                searchInput.placeholder = 'Enter value to find (array is now sorted)';
            }
        }, sortedArray);
    }

    showPopup(message, type) {
        const resultDiv = document.getElementById('searchResult');
        if (resultDiv) {
            resultDiv.innerHTML = message;
            resultDiv.className = `result ${type}`;

            setTimeout(() => {
                if (resultDiv.innerHTML === message) {
                    resultDiv.innerHTML = '';
                    resultDiv.className = 'result';
                }
            }, 5000);
        }
    }
}