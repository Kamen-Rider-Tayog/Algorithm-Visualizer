// Constants for the visualizer

// Array settings
export const DEFAULT_ARRAY_SIZE = 40;
export const MIN_ARRAY_SIZE = 3;
export const MAX_ARRAY_SIZE = 50;
export const MAX_VALUE = 100;
export const MIN_VALUE = 5;

// Animation settings - Speed presets (ms between steps)
export const SPEED_PRESETS = {
    0: 200,  // Slowest
    1: 100,  // Slower
    2: 50,   // Chill (default)
    3: 25,   // Faster
    4: 10    // Fastest
};

export const SPEED_LABELS = {
    0: 'Slowest',
    1: 'Slower',
    2: 'Chill',
    3: 'Faster',
    4: 'Fastest'
};

export const DEFAULT_SPEED_LEVEL = 2;

// Canvas settings
export const CANVAS_WIDTH = 800;
export const CANVAS_HEIGHT = 400;

// Color settings
export const COLORS = {
    NORMAL: '#4a90e2',
    COMPARING: '#f39c12',
    SWAPPING: '#e74c3c',
    SORTED: '#27ae60',
    CORRECT_POSITION: '#2ecc71',
    FOUND: '#2ecc71',
    SEARCHING: '#f1c40f'
};
