import {Paper as MuiPaper, PaperProps as MuiPaperProps, PaperOwnProps as MuiPaperOwnProps} from '@mui/material';

export type PaperProps = MuiPaperProps & MuiPaperOwnProps;

export const Paper = (props: PaperProps) => {
  return <MuiPaper {...props} />;
};
