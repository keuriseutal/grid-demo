import Box from '@mui/material/Box';
import PlayCircleIcon from '@mui/icons-material/PlayCircle';

import {Grid} from '@atoms';
import {Tile} from '@molecules';

type GridContainerProps = {
  gridSize: number
  xAxis?: number,
  yAxis?: number,
  direction?: string
  columnSize: number;
  tileCount: number;
  spacing?: number;
}

export const GridContainer = ( {gridSize, xAxis, yAxis, direction, columnSize, tileCount, spacing = 0.5}: GridContainerProps) => {

  const getContent = (index: number) => {
    const currentX = index % gridSize;
    const currentY = (gridSize - 1) - Math.floor(index / gridSize);
        
    if(xAxis !== undefined && yAxis !== undefined && currentX === xAxis && currentY === yAxis) {
      return <PlayCircleIcon sx={{
        fontSize: 40,
        transform: direction === 'SOUTH' ? 'rotate(90deg)' : 
        direction === 'WEST' ? 'rotate(180deg)' :
        direction === 'NORTH' ? 'rotate(270deg)' : 'rotate(0deg)',
      }} />;
    }

    return `${currentX}, ${currentY}`;
  }

  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={spacing}>
          {[...Array(tileCount)].map((_, index) => (
          <Grid size={columnSize} key={index}>
            <Tile content={getContent(index)} />
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}
