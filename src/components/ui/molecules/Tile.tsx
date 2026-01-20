import { ReactNode } from 'react';
import {Paper} from '@atoms';

type TileProps = {
  content?: ReactNode;
}

export const Tile = ({ content }: TileProps) => {
  return (
    <Paper 
      sx={{ 
        padding: 2,
        textAlign: 'center', 
        color: 'white',
        backgroundColor: '#000000',
        height: '80px', // Example height
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {content}
    </Paper>
  );
}
