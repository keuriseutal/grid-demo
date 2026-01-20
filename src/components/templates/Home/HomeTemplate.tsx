import { Stack } from '@mui/material';
import {GridContainer, GridFields} from '@organisms';

type HomeTemplateProps = {
  containerProps: {
    gridSize: number,
    columnSize: number,
    tileCount: number,
    xAxis?: number,
    yAxis?: number,
    direction?: string
  };
  fieldProps: {
    positionAndDirection: string,
    positionAndDirectionError: string,
    gridSizeError: string
  };
  gridSize: number;
  onChangePositionAndDirection: (positionAndDirection: string) => void;
  onChangeGridSize: (size: number) => void;
}

export const HomeTemplate = (props: HomeTemplateProps) => {

  return (
    <Stack spacing={1}>
      <GridFields
        {...props.fieldProps}
        gridSize={props.gridSize}
        onChangePositionAndDirection={props.onChangePositionAndDirection}
        onChangeGridSize={props.onChangeGridSize}
      />
      <GridContainer {...props.containerProps} />
    </Stack>
  );
};
