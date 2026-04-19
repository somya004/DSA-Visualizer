# DSA Visualizer

A full-stack web application for visualizing data structures and algorithms, built with React, Vite, Tailwind CSS, and Node.js.

## Features

- **Sorting Visualizer**: Interactive visualization of popular sorting algorithms
  - Bubble Sort
  - Selection Sort  
  - Insertion Sort
  - Merge Sort
- **Adjustable Controls**: 
  - Array size slider (10-100 elements)
  - Sorting speed slider (1-100%)
  - Algorithm selection dropdown
- **Visual Feedback**:
  - Yellow: Comparing elements
  - Red: Swapping elements
  - Green: Sorted elements
  - Blue: Unsorted elements
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Frontend**: React 18 with Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router
- **Backend**: Node.js with Express (planned)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd dsa-visualizer
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Usage

### Sorting Visualizer

1. **Generate New Array**: Click the "Generate New Array" button to create a random array
2. **Adjust Settings**: 
   - Use the array size slider to change the number of elements (10-100)
   - Use the speed slider to control animation speed (1-100%)
   - Select an algorithm from the dropdown
3. **Start Sorting**: Click "Start Sorting" to begin the visualization
4. **Watch the Animation**: Observe how different algorithms sort the array

### Algorithm Colors

- 🔵 **Blue**: Unsorted elements
- 🟡 **Yellow**: Elements being compared
- 🔴 **Red**: Elements being swapped
- 🟢 **Green**: Sorted elements

## Project Structure

```
dsa-visualizer/
├── src/
│   ├── algorithms/          # Sorting algorithm implementations
│   │   ├── bubbleSort.js
│   │   ├── selectionSort.js
│   │   ├── insertionSort.js
│   │   └── mergeSort.js
│   ├── components/          # Reusable components
│   │   └── Navbar.jsx
│   ├── pages/              # Page components
│   │   ├── Home.jsx
│   │   └── SortingVisualizer.jsx
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # App entry point
│   └── index.css           # Global styles
├── public/                 # Static assets
├── index.html             # HTML template
├── package.json           # Dependencies and scripts
├── tailwind.config.js     # Tailwind configuration
├── postcss.config.js      # PostCSS configuration
└── vite.config.js         # Vite configuration
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Future Enhancements

- [ ] Graph Visualizer (BFS, DFS, Dijkstra's Algorithm)
- [ ] Data Structure Visualizer (Stacks, Queues, Trees)
- [ ] Algorithm Complexity Analysis
- [ ] Comparison Mode (compare multiple algorithms)
- [ ] Dark Mode
- [ ] Sound Effects for animations

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License.
