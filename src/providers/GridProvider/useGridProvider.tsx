import {useContext} from 'react';

import {GridContext} from 'providers/GridProvider/GridContext';

export const useGridProvider = () => {
  const context = useContext(GridContext);
  if (context === undefined) {
    throw new Error(
      'useGridProvider() hook must be used within <GridContext/>'
    );
  }
  return context;
};
