// Utility functions for array manipulation

import { DEFAULT_ARRAY_SIZE, MAX_VALUE, MIN_VALUE } from './constants.js';

export function generateRandomArray(size = DEFAULT_ARRAY_SIZE) {
    const array = [];
    for (let i = 0; i < size; i++) {
        const value = Math.floor(Math.random() * (MAX_VALUE - MIN_VALUE + 1)) + MIN_VALUE;
        array.push(value);
    }
    return array;
}

export function copyArray(array) {
    return [...array];
}

export function swap(array, i, j) {
    if (i === j) return;
    const temp = array[i];
    array[i] = array[j];
    array[j] = temp;
}

export function isSorted(array) {
    for (let i = 0; i < array.length - 1; i++) {
        if (array[i] > array[i + 1]) {
            return false;
        }
    }
    return true;
}

export function getMaxValue(array) {
    return Math.max(...array);
}

export function getMinValue(array) {
    return Math.min(...array);
}