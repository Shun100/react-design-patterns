import { useState } from "react";
import useToggle from "./hooks/useToggle";
import toggleReducer from "./reducer/toggleReducer";
import { actionTypes } from "./const/const";

function Toggle() {
  const [clicksSinceReset, setClicksSinceReset] = useState(0);

  const tooManyClicks = clicksSinceReset >= 4;

  const { on, toggle, setOn, setOff } = useToggle({
    reducer(currentState, action) {
      // toggleReducerにはデフォルトのアクションが定義されている
      const changes = toggleReducer(currentState, action );

      // トグル回数が4回以上のときはon actionの動きを変更してreducerを返す。
      if (tooManyClicks && action.type === actionTypes.toggle) {
        return { ...changes, on: currentState.on };
      }

      // 3回以下のときは、デフォルトのreducerをそのまま返す。
      return changes;
    }
  });

  const handleToggle = () => {
    toggle();
    setClicksSinceReset(count => count + 1);
  };

  const handleReset = () => {
    setClicksSinceReset(0);
  };

  return (
    <div>
      <button onClick={setOff}>OFF</button>
      <button onClick={setOn}>ON</button>
      <button onClick={handleToggle}>{on ? 'ON' : 'OFF'}</button>
      <p>クリック回数: {clicksSinceReset}</p>

      {tooManyClicks && (
        <button onClick={handleReset}>Reset</button>
      )}
    </div>
  );
}

export default Toggle;