import { actionTypes } from '../const/const';
import type { ToggleState, ToggleAction } from '../types/types';

/**
 * デフォルトの状態更新ルールを定義した関数。
 * @param state { ToggleState } - 現在の状態
 * @param action { ToggleAction } - 実行したい状態変更の内容
 * @returns { ToggleState } - 次の状態
 */
function toggleReducer(state: ToggleState, action: ToggleAction): ToggleState {

  // Actionに応じた状態を返す
  switch(action.type) {

    // toggle actionなら、状態をひっくり返す
    case actionTypes.toggle:
      return { on: !state.on };

    // on actionなら、onにする
    case actionTypes.on:
      return { on: true };

    // off actionなら、offにする
    case actionTypes.off:
      return { on: false };

    default: {
      const exhaustiveCheck: never = action;
      throw new Error(`Unhandled action: ${exhaustiveCheck}`);
    }
  }
}

export default toggleReducer;