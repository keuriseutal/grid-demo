import { Direction } from "models/direction";

export interface GridContextState {
  size: number;
  xAxis?: number;
  yAxis?: number;
  direction?: Direction;
  history: Array<{
    xAxis: number;
    yAxis: number;
    direction: Direction;
  }>;
}

export interface GridContextPayload {
  size?: number;
  xAxis?: number;
  yAxis?: number;
  direction?: Direction;
}

export enum GridContextActionTypes {
  UpdateSize,
  UpdatePositionAndDirection
}

export type GridContextAction = {
  type: GridContextActionTypes;
  payload: GridContextPayload;
};

const DEFAULT_GRID_SIZE = 5;

export const initialGridState: GridContextState = {
  size: DEFAULT_GRID_SIZE,
  history: [],
  xAxis: undefined,
  yAxis: undefined,
  direction: undefined
};

export const gridReducer = (
  state: GridContextState,
  action: GridContextAction
): GridContextState => {
  switch (action.type) {

    case GridContextActionTypes.UpdateSize: {
      if (action.payload?.size) {
        return {
          ...state,
          size: action.payload.size ?? state.size,
          history: []
        };
      }

      return {...state};
    }

    case GridContextActionTypes.UpdatePositionAndDirection: {
      if (action.payload?.xAxis !== undefined && action.payload?.yAxis !== undefined && action.payload?.direction) {
        return {
          ...state,
          xAxis: action.payload.xAxis ?? state.xAxis,
          yAxis: action.payload.yAxis ?? state.yAxis,
          direction: action.payload.direction ?? state.direction,
          history: [
            {
              xAxis: action.payload.xAxis,
              yAxis: action.payload.yAxis,
              direction: action.payload.direction
            },
            ...state.history
          ]
        };
      }

      return {...state};
    }

    default: {
      throw new Error(`Unhandled action type: ${action.type}`);
    }
  }
};
