# Phase 4 Research: Data Visualization Library

## Context
Phase 4 requires displaying client progress data (e.g., body weight over time, exercise volume over time) using charts/graphs.

## Options
1. **Recharts**
   - Well-established React charting library.
   - Built with D3.js under the hood.
   - Easy to compose React components (`<LineChart>`, `<XAxis>`, etc.).
   - Responsive and customizable.
2. **Chart.js / react-chartjs-2**
   - Canvas-based rendering.
   - Very popular, but slightly less "React-native" than Recharts.
3. **Custom HTML/CSS / SVG**
   - No extra dependencies.
   - Too complex to build responsive line charts from scratch for this MVP.

## Decision
**Recharts** will be used for Phase 4. It provides the quickest path to visually appealing and responsive line/bar charts out-of-the-box for React applications, cleanly fitting our component structure.

## Actions
- Install `recharts` in the frontend client.
