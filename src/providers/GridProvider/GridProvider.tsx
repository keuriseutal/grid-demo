import {useReducer} from 'react';

import {GridContext} from './GridContext';
import {
  GridContextActionTypes,
  gridReducer,
  initialGridState,
} from './GridReducer';
import { Direction } from 'models/direction';

type GridProviderProps = ComponentWithChildren;

export const GridProvider = ({children}: GridProviderProps) => {
  const [store, dispatch] = useReducer(gridReducer, initialGridState);

  const handleUpdateSize = (
    size: number,
  ) => {
    dispatch({
      type: GridContextActionTypes.UpdateSize,
      payload: {
        size
      },
    });
  };

  const handleUpdateGridPositionAndDirection = (
    xAxis: number,
    yAxis: number,
    direction: Direction,
  ) => {
    dispatch({
      type: GridContextActionTypes.UpdatePositionAndDirection,
      payload: {
        xAxis,
        yAxis,
        direction
      },
    });
  };

  return (
    <GridContext.Provider
      value={{
        size: store.size,
        xAxis: store.xAxis,
        yAxis: store.yAxis,
        direction: store.direction,
        history: store.history,
        actions: {
          updateSize: handleUpdateSize,
          updatePositionAndDirection: handleUpdateGridPositionAndDirection,
        },
      }}
    >
      {children}
    </GridContext.Provider>
  );
};
