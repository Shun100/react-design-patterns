import { useReducer } from "react";
import type { ToggleAction, ToggleState } from "../types/types";
import toggleReducer from "../reducer/toggleReducer";
import { actionTypes } from "../const/const";

type UseToggleOptions = {
  reducer?: (state: ToggleState, action: ToggleAction) => ToggleState
};

/**
 * Custom Hook
 */
function useToggle({ reducer = toggleReducer }: UseToggleOptions = {}) {
  /**
   * useReducer
   * 
   * stateとdispatch(actionを送信する関数)を返すHook
   * 戻り値であるdispatchにactionを渡すことで、stateが更新される。
   * 
   * useStateと同様に状態を管理するためのHooksであるが、複雑なstateを扱うときはuseReducerを利用した方が良い。
   * - stateを更新するために、別のstateを参照する必要がある。
   * - stateを更新したら、別のstateも一緒に更新する必要がある。
   * - stateを更新するロジックが複雑。
   * 
   * 理由としては
   * - reducer
   *   - stateの更新ロジックがreducerに集約されるため、更新ロジックがコード上の様々な場所に散らばらない。
   *   - 更新ロジックの追加や変更をしたいときはreducerだけを変更すれば良い。
   *   - stateがどのように更新されているかを知りたいときはreducerだけを見れば良い。
   * - dispatch
   *   - コンポーネントに渡すstate更新関数がdispatchだけになり、様々なコードを渡す必要が無くなる。
   * 
   * @param reducer { function } - 状態更新処理(関数)
   * @param initialState { state } - 初期状態
   */
  const [state, dispatch] = useReducer(reducer, { on: false });

  // toggle actionのときの状態遷移処理。実際の処理はreducerに委譲する。
  const toggle = () => dispatch({ type: actionTypes.toggle });

  // toggle onのときの状態遷移処理。実際の処理はreducerに委譲する。
  const setOn = () => dispatch({ type: actionTypes.on });

  // toggle offのときの状態遷移処理。実際の処理はreducerに委譲する。
  const setOff = () => dispatch({ type: actionTypes.off });

  return { on: state.on, toggle, setOn, setOff };
}

export default useToggle;