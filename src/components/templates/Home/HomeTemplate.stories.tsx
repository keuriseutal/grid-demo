import type { Meta, StoryObj } from '@storybook/react-vite';

import { HomeTemplate } from './HomeTemplate';
import { GridProvider } from 'providers/GridProvider';

const meta = {
  component: HomeTemplate,
  decorators: [
    (Story) => (
      <GridProvider>
        <Story />
      </GridProvider>
    ),
  ],
} satisfies Meta<typeof HomeTemplate>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    containerProps: {
      "gridSize": 5,
      "columnSize": 2.4,
      "tileCount": 25
    },
    fieldProps: {},
    gridSize: 5,
    onChangePositionAndDirection: () => {},
    onChangeGridSize: () => {}
  }
};

export const InvalidGridSize: Story = {
  args: {
    containerProps: {
      "gridSize": 5,
      "columnSize": 2.4,
      "tileCount": 25
    },

    fieldProps: {
      "positionAndDirection": "",
      "positionAndDirectionError": "",
      "gridSizeError": "Grid can only support size from 3 to 5."
    },

    gridSize: 123
  }
};

export const ObjectAtSouthWestFacingNorth: Story = {
  args: {
    containerProps: {
      "gridSize": 5,
      "columnSize": 2.4,
      "tileCount": 25,
      "xAxis": 0,
      "yAxis": 0,
      "direction": "NORTH"
    },

    fieldProps: {
      "positionAndDirection": "0,0 NORTH",
      "positionAndDirectionError": "",
      "gridSizeError": ""
    },

    gridSize: 5
  }
};

export const ObjectAtNorthWestFacingSouth: Story = {
  args: {
    containerProps: {
      "gridSize": 5,
      "columnSize": 2.4,
      "tileCount": 25,
      "xAxis": 0,
      "yAxis": 4,
      "direction": "SOUTH"
    },

    fieldProps: {
      "positionAndDirection": "0,4 SOUTH",
      "positionAndDirectionError": "",
      "gridSizeError": ""
    },

    gridSize: 5
  }
};

export const ObjectAtNorthEastFacingEast: Story = {
  args: {
    containerProps: {
      "gridSize": 5,
      "columnSize": 2.4,
      "tileCount": 25,
      "xAxis": 4,
      "yAxis": 4,
      "direction": "EAST"
    },

    fieldProps: {
      "positionAndDirection": "4,4 EAST",
      "positionAndDirectionError": "",
      "gridSizeError": ""
    },

    gridSize: 5
  }
};

export const ObjectAtSouthEastFacingWest: Story = {
  args: {
    containerProps: {
      "gridSize": 5,
      "columnSize": 2.4,
      "tileCount": 25,
      "xAxis": 4,
      "yAxis": 0,
      "direction": "WEST"
    },

    fieldProps: {
      "positionAndDirection": "4,0 WEST",
      "positionAndDirectionError": "",
      "gridSizeError": ""
    },

    gridSize: 5
  }
};

export const ObjectOutOfBounds: Story = {
  args: {
    containerProps: {
      "gridSize": 3,
      "columnSize": 4,
      "tileCount": 9,
      "xAxis": 3,
      "yAxis": 3,
      "direction": "WEST"
    },

    fieldProps: {
      "positionAndDirection": "3,3 WEST",
      "positionAndDirectionError": "x axis is out of bounds",
      "gridSizeError": ""
    },

    gridSize: 3
  }
};

export const ObjectInBoundAfterGridSizeUpdate: Story = {
  args: {
    containerProps: {
      "gridSize": 4,
      "columnSize": 3,
      "tileCount": 16,
      "xAxis": 3,
      "yAxis": 3,
      "direction": "WEST"
    },

    fieldProps: {
      "positionAndDirection": "3,3 WEST",
      "positionAndDirectionError": "",
      "gridSizeError": ""
    },

    gridSize: 4
  }
};