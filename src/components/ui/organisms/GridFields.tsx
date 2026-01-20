import {TextField, Grid} from '@atoms';

type GridFieldsProps = {
  positionAndDirection: string;
  positionAndDirectionError: string;
  gridSizeError: string;
  gridSize: number;
  onChangePositionAndDirection: (positionAndDirection: string) => void;
  onChangeGridSize: (size: number) => void;
}

export const GridFields = ({
  positionAndDirection,
  positionAndDirectionError = '',
  gridSizeError = '',
  gridSize,
  onChangePositionAndDirection,
  onChangeGridSize
}: GridFieldsProps) => {
  return (
    <Grid container spacing={2}>
      <Grid size={8}>
        <TextField
          error={positionAndDirectionError.length > 0}
          fullWidth
          label="Please input your desired location and direction"
          placeholder= "x,y DIRECTION (e.g., 1,1 NORTH)"
          value={positionAndDirection}
          slotProps={{
            inputLabel: { shrink: true }
          }}
          helperText={positionAndDirectionError}
          onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
            onChangePositionAndDirection(event.target.value);
          }}
        />        
      </Grid>
      <Grid size={4}>
        <TextField
          error={gridSizeError.length > 0}
          fullWidth
          label="Please input grid size"  
          type="number"
          defaultValue={gridSize}
          slotProps={{
            htmlInput: { min: 3, max: 5, step: 1 },
            inputLabel: { shrink: true }
          }}
          helperText={gridSizeError}
          onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
            onChangeGridSize(Number(event.target.value));
          }}
        />
      </Grid>
    </Grid>
  )
}
