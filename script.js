const container = document.getElementById('visualization-container');
const sizeSlider = document.getElementById('size-slider');
const speedSlider = document.getElementById('speed-slider');
const generateBtn = document.getElementById('generate-btn');
const sortBtn = document.getElementById('sort-btn');

let array = [];
let delay = 1010 - speedSlider.value;
let isSorting = false;

// Initialize
function init() {
    generateArray();

    sizeSlider.addEventListener('input', generateArray);

    speedSlider.addEventListener('input', () => {
        delay = 1010 - speedSlider.value;
    });

    generateBtn.addEventListener('click', generateArray);
    sortBtn.addEventListener('click', startSort);
}

// Generate new random array
function generateArray() {
    if (isSorting) return;

    array = [];
    container.innerHTML = '<div class="radial-center"></div>';
    const size = parseInt(sizeSlider.value);

    const barWidth = Math.max(2, 350 / size);

    for (let i = 0; i < size; i++) {
        const value = Math.floor(Math.random() * 160) + 20; // Values between 20px and 180px height
        array.push(value);

        const bar = document.createElement('div');
        bar.classList.add('array-bar');
        bar.style.height = `${value}px`;
        bar.style.width = `${barWidth}px`;
        bar.style.marginLeft = `-${barWidth / 2}px`;

        const angle = (360 / size) * i;
        bar.style.transform = `rotate(${angle}deg) translateY(-45px)`;

        container.appendChild(bar);
    }
}

// Sleep function for animation
function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Update UI States
function setSortingState(sorting) {
    isSorting = sorting;
    generateBtn.disabled = sorting;
    sizeSlider.disabled = sorting;
    sortBtn.disabled = sorting;
}

async function startSort() {
    if (isSorting) return;
    setSortingState(true);

    await quicksort(0, array.length - 1);

    // Final sorted animation
    const bars = document.getElementsByClassName('array-bar');
    for (let i = 0; i < bars.length; i++) {
        bars[i].classList.add('sorted');
        await sleep(15); // Quick green sweep
    }

    setSortingState(false);
}

// Quicksort implementation
async function quicksort(low, high) {
    if (low < high) {
        let pivotIndex = await partition(low, high);

        await quicksort(low, pivotIndex - 1);
        await quicksort(pivotIndex + 1, high);
    } else if (low === high) {
        const bars = document.getElementsByClassName('array-bar');
        // It's in place, we could highlight it, but we have a final sweep
    }
}

async function partition(low, high) {
    const bars = document.getElementsByClassName('array-bar');

    let pivotValue = array[high];
    let i = low - 1;

    // Visualizing the pivot
    bars[high].classList.add('pivot');

    for (let j = low; j < high; j++) {
        // Highlight current element being compared
        bars[j].classList.add('comparing');
        await sleep(delay);

        if (array[j] < pivotValue) {
            i++;
            // Swap array elements
            let temp = array[i];
            array[i] = array[j];
            array[j] = temp;

            // Highlight the elements to be swapped
            bars[i].classList.add('comparing');

            // Swap DOM elements heights
            bars[i].style.height = `${array[i]}px`;
            bars[j].style.height = `${array[j]}px`;

            await sleep(delay);
            bars[i].classList.remove('comparing');
        }

        bars[j].classList.remove('comparing');
    }

    // Swap pivot to correct position
    i++;
    let temp = array[i];
    array[i] = array[high];
    array[high] = temp;

    bars[i].style.height = `${array[i]}px`;
    bars[high].style.height = `${array[high]}px`;

    // Pivot visually moved to its final spot
    bars[high].classList.remove('pivot');
    bars[i].classList.add('pivot');
    await sleep(delay);
    bars[i].classList.remove('pivot');

    return i;
}

// Run init
init();
