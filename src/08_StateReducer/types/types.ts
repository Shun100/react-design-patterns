import { actionTypes } from '../const/const';

export type ToggleState = {
  on: boolean;
};

export type ToggleAction =
  | { type: typeof actionTypes.toggle }
  | { type: typeof actionTypes.on }
  | { type: typeof actionTypes.off };