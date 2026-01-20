import type { Meta, StoryObj } from '@storybook/react-vite';

import { GridFields } from './GridFields';

const meta = {
  component: GridFields,
} satisfies Meta<typeof GridFields>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    positionAndDirectionError: "",
    gridSizeError: "",
    gridSize: 5,
    onChangePositionAndDirection: () => {},
    onChangeGridSize: () => {}
  }
};

export const InvalidGridSize: Story = {
  args: {
    positionAndDirectionError: "",
    gridSizeError: "Grid can only support size from 3 to 5.",
    gridSize: 123
  }
};

export const ValidPositionAndDirection: Story = {
  args: {
    positionAndDirectionError: "",
    gridSizeError: "",
    gridSize: 5
  }
};

export const InvalidFormatWithSpacing: Story = {
  args: {
    positionAndDirectionError: "Input format is incorrect. Correct format: x,y DIRECTION (e.g., 0,0 NORTH)",
    gridSizeError: "",
    gridSize: 5,
    positionAndDirection: "0, 0 NORTH"
  }
};

export const InvalidFormatWrongDirection: Story = {
  args: {
    positionAndDirectionError: "Input format is incorrect. Correct format: x,y DIRECTION (e.g., 0,0 NORTH)",
    gridSizeError: "",
    gridSize: 5,
    positionAndDirection: "0,0 NORTHEAST"
  }
};

export const XAxisOutOfBounds: Story = {
  args: {
    positionAndDirectionError: "x axis is out of bounds",
    gridSizeError: "",
    gridSize: 5,
    positionAndDirection: "5,1 NORTH"
  }
};

export const YAxisOutOfBounds: Story = {
  args: {
    positionAndDirectionError: "y axis is out of bounds",
    gridSizeError: "",
    gridSize: 5,
    positionAndDirection: "1,5 NORTH"
  }
};

export const InvalidFormatDirectionNotUppercase: Story = {
  args: {
    positionAndDirectionError: "Input format is incorrect. Correct format: x,y DIRECTION (e.g., 0,0 NORTH)",
    gridSizeError: "",
    gridSize: 5,
    positionAndDirection: "0, 0 North"
  }
};