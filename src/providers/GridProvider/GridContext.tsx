import {createContext} from 'react';
import { Direction } from 'models/direction';

export interface GridContextProps {
  size: number;
  xAxis?: number;
  yAxis?: number;
  direction?: Direction;
  history: Array<{
    xAxis: number;
    yAxis: number;
    direction: Direction;
  }>;
  actions: {
    updateSize: (
      size: number,
    ) => void,
    updatePositionAndDirection: (
      xAxis: number,
      yAxis: number,
      direction: Direction,
    ) => void
  };
}

export const GridContext = createContext<
  GridContextProps | undefined
>(undefined);
