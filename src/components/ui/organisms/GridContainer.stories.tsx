import type { Meta, StoryObj } from '@storybook/react-vite';

import { GridContainer } from './GridContainer';

const meta = {
  component: GridContainer,
} satisfies Meta<typeof GridContainer>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    gridSize: 5,
    columnSize: 2.4,
    tileCount: 25
  }
};

export const FourByFour: Story = {
  args: {
    gridSize: 4,
    columnSize: 3,
    tileCount: 16
  }
};

export const ThreeByThree: Story = {
  args: {
    gridSize: 3,
    columnSize: 4,
    tileCount: 9
  }
};

export const FiveByFiveCenterNorth: Story = {
  args: {
    gridSize: 5,
    columnSize: 2.4,
    tileCount: 25,
    xAxis: 2,
    yAxis: 2,
    direction: "NORTH"
  }
};

export const FiveByFiveCenterSouth: Story = {
  args: {
    gridSize: 5,
    columnSize: 2.4,
    tileCount: 25,
    xAxis: 2,
    yAxis: 2,
    direction: "SOUTH"
  }
};

export const FiveByFiveCenterEast: Story = {
  args: {
    gridSize: 5,
    columnSize: 2.4,
    tileCount: 25,
    xAxis: 2,
    yAxis: 2,
    direction: "EAST"
  }
};

export const FiveByFiveCenterWest: Story = {
  args: {
    gridSize: 5,
    columnSize: 2.4,
    tileCount: 25,
    xAxis: 2,
    yAxis: 2,
    direction: "WEST"
  }
};