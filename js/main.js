// Main Entry Point - Initializes the application

import { getVisualizer } from './visualizer.js';
import { SortController } from './controllers/sortController.js';
import { SearchController } from './controllers/searchController.js';
import { generateRandomArray } from './utils/arrayUtils.js';
import { DEFAULT_ARRAY_SIZE } from './utils/constants.js';

// Wait for DOM to be ready
document.addEventListener('DOMContentLoaded', () => {
    initApp();
});

function initApp() {
    console.log('Initializing Sorting and Searching Visualizer');

    // Get visualizer instance
    const visualizer = getVisualizer('canvas');

    // Generate initial array
    const initialArray = generateRandomArray(DEFAULT_ARRAY_SIZE);
    visualizer.setArray(initialArray);

    // Initialize controllers
    const sortController = new SortController();
    const searchController = new SearchController(sortController);

    // Pass array reference to search controller
    searchController.setArray(initialArray);

    // Update search controller when array changes
    const originalGenerateNewArray = sortController.generateNewArray.bind(sortController);
    sortController.generateNewArray = () => {
        originalGenerateNewArray();
        searchController.setArray(sortController.currentArray);
    };

    // Handle window resize
    window.addEventListener('resize', () => {
        setTimeout(() => {
            const currentArray = visualizer.array || initialArray;
            visualizer.setArray(currentArray);
        }, 100);
    });

    console.log('Application ready');
}