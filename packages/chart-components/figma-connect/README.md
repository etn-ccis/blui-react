# Figma Code Connect — React Components

This project uses [Figma Code Connect](https://github.com/figma/code-connect) to link React components to their corresponding Figma designs.

## Setup

### Environment Variables

A `.env` file is required at the package root (`packages/bl-charts-components/.env`). This file is **not committed to the repository**.

| Variable                       | Description                                                        |
| ------------------------------ | ------------------------------------------------------------------ |
| `FIGMA_ACCESS_TOKEN`           | Personal access token generated from your Figma account            |
| `HTTPS_PROXY`                  | Corporate proxy URL for HTTPS requests (if applicable)             |
| `HTTP_PROXY`                   | Corporate proxy URL for HTTP requests (if applicable)              |
| `NODE_TLS_REJECT_UNAUTHORIZED` | Set to `0` to bypass corporate SSL certificate verification issues |

### Generating a Figma Access Token

1. Go to [figma.com](https://www.figma.com)
2. Click your avatar (top-left) → **Settings**
3. Navigate to **Security** → **Personal access tokens**
4. Click **Generate new token**
5. Copy the token and add it to your `.env` file

## Publishing

From the package root (`packages/bl-charts-components/`):

```sh
yarn figma:publish
```

## Unpublishing

From the package root (`packages/bl-charts-components/`):

```sh
yarn figma:unpublish
```

## Project Structure

```
packages/bl-charts-components/figma-connect/
├── BarChartWithThreshold.figma.tsx
├── BarChartWithUnderlay.figma.tsx
├── GaugeChart.figma.tsx
├── GaugeChartWithInfoThreshold.figma.tsx
├── GaugeChartWithScaleThreshold.figma.tsx
├── HorizontalBarChart.figma.tsx
├── LineChart.figma.tsx
├── LineChartWithCheckbox.figma.tsx
├── LineChartWithThreshold1.figma.tsx
├── LineChartWithThreshold2.figma.tsx
├── LineChartWithThreshold3.figma.tsx
├── PairedBarChart.figma.tsx
├── PieChart.figma.tsx
├── RingChart.figma.tsx
├── SankeyEnergyFlow.figma.tsx
├── SankeyWithDataAnnotation.figma.tsx
├── SimpleLineBarChart.figma.tsx
├── StackedBarChart.figma.tsx
├── StackedBarLineMixedChart.figma.tsx
├── VerticalBarChart.figma.tsx
└── README.md
```

## Adding a New Component

1. Get the Figma component URL (right-click the component in Figma → **Copy link**)
2. Run the create command from the package root:
   ```sh
   yarn figma connect create '<figma-url>' --outFile figma-connect/<ComponentName>.figma.tsx
   ```
3. Update the generated file to import from the correct source path and map props accurately
4. Run `yarn figma:publish`
