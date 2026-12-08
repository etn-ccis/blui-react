# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

# v2.1.0 (Unreleased)

### Added

- Added shared motion and hover effect on Heatmap.

# v2.0.0 (October 30, 2026)

### Added

- `GaugeChart` — gauge chart for visualizing a value against a range.
- `SankeyDiagram` — Sankey flow diagram.
- `LineBarComposedChart` — composed chart combining line and bar series.
- `BarColumnHeatmapChart` — heatmap chart for comparing values across rows and columns using color intensity.
- `CalendarHeatmapChart` — calendar heatmap for visualizing daily values using color intensity.
- Installation guide in the documentation site covering package installation, peer dependencies, and basic usage.
- Added new peer dependencies of `echarts` and `react-echarts-library`.

### Changed

- Updated `BarChart`, `LineChart`, and `PieChart` with design and usability improvements.
- Added style customization via `sx` and `classes` props and empty state content to existing charts.
- Updated the props API across chart components.
- Upgraded peer dependencies to React 19, MUI 9, Recharts 3, react-dom 19 and @brightlayer-ui/react-components 8.

# v1.0.0 (April 29, 2025)

### Added

- Initial release of `@blui-community/bl-charts-components`.
- Chart components built on Recharts and Material UI (MUI):
    - `BarChart` — vertical, horizontal, stacked, and paired bar charts.
    - `LineChart` — line charts with reference lines and thresholds.
    - `PieChart` — pie and ring charts with configurable legends and tooltips.
- `TimeSelector` — shared data-granularity selection control.
- `DataManipulation` utilities for preparing chart data.
