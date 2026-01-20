import {useEffect, useState} from 'react';

import { useGridProvider } from 'providers/GridProvider';
import { HomeTemplate } from 'components/templates';
import { Direction } from 'models/direction';

export const Home = () => {
  const MAX_MUI_GRID_SIZE = 12;
  const DEFAULT_GRID_SIZE = 5;
  const DEFAULT_COLUMN_SIZE = MAX_MUI_GRID_SIZE/DEFAULT_GRID_SIZE;
  const DEFAULT_TILE_COUNT = Math.pow(DEFAULT_GRID_SIZE, 2);

   const grid = useGridProvider();

  const [templateProps, setTemplateProps] = useState({
    container: {
      gridSize: DEFAULT_GRID_SIZE,
      columnSize: DEFAULT_COLUMN_SIZE,
      tileCount: DEFAULT_TILE_COUNT,
    },
    fields: {
      positionAndDirection: '',
      positionAndDirectionError: '',
      gridSizeError: ''
    }
  });

  useEffect(() => {
    const columnSize = MAX_MUI_GRID_SIZE/grid.size;
    const tileCount = Math.pow(grid.size, 2);

    setTemplateProps((prev) => ({ ...prev, container: { gridSize: grid.size, columnSize, tileCount }}));
  }, [grid.size]);

  const onChangePositionAndDirection = (newPositionAndDirection: string, gridSize?: number) => {

    const formatPattern = /^\d,\d (NORTH|EAST|SOUTH|WEST)$/;
    
    if(!formatPattern.test(newPositionAndDirection)) {
      setTemplateProps(
        (prev) => ({ 
          ...prev,
          fields: {
            ...prev.fields,
            positionAndDirection: newPositionAndDirection,
            positionAndDirectionError: "Input format is incorrect. Correct format: x,y DIRECTION (e.g., 0,0 NORTH)"
          }
        })
      );
      return;
    }

    const xAxis = Number(newPositionAndDirection.charAt(0));      
    const yAxis = Number(newPositionAndDirection.charAt(2));

    if(xAxis >= (gridSize ?? grid.size)) {
      setTemplateProps(
        (prev) => ({ 
          ...prev,
          fields: {
            ...prev.fields,
            positionAndDirection: newPositionAndDirection,
            positionAndDirectionError: "x axis is out of bounds"
          }
        })
      );
      return;
    }

    if(yAxis >= (gridSize ?? grid.size)) {
      setTemplateProps(
        (prev) => ({ 
          ...prev,
          fields: {
            ...prev.fields,
            positionAndDirection: newPositionAndDirection,
            positionAndDirectionError: "y axis is out of bounds"
          }
        })
      );
      return;
    }

    const direction = newPositionAndDirection.substring(4).trim() as Direction

    setTemplateProps(
      (prev) => ({ 
        ...prev,
        fields: {
          ...prev.fields,
          positionAndDirection: newPositionAndDirection,
          positionAndDirectionError: ""
        }
      })
    );

    grid.actions.updatePositionAndDirection(xAxis, yAxis, direction);
  }

  const onChangeGridSize = (newSize: number) => {
    if(!(newSize >=3 && newSize <=5)) {
      setTemplateProps(
        (prev) => ({ 
          ...prev,
          fields: {
            ...prev.fields,
            gridSizeError: "Grid can only support size from 3 to 5."
          }
        })
      );
      return;
    }

    setTemplateProps(
      (prev) => ({ 
        ...prev,
        fields: {
          ...prev.fields,
          gridSizeError: ""
        }
      })
    );

    grid.actions.updateSize(newSize);

    onChangePositionAndDirection(templateProps.fields.positionAndDirection, newSize);
  }

  return (
    <HomeTemplate
      containerProps={{...templateProps.container, xAxis: grid.xAxis, yAxis: grid.yAxis, direction: grid.direction}}
      fieldProps={templateProps.fields}
      gridSize={grid.size}
      onChangePositionAndDirection={onChangePositionAndDirection}
      onChangeGridSize={onChangeGridSize}
    />
  );
};
