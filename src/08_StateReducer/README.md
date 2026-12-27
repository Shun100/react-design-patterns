# State Reducer

コンポーネントやカスタムフックが持つ状態更新のロジックを、利用側からカスタマイズできるようにする。

## Reducerとは

プログラミング全体の概念としては、「複数の値やデータ、操作などを、ある規則に従って順番に処理し、1つの結果に集約すること」を言う。一言で言うと、「畳み込み・集約」。

フロントエンドに限定すると、「現在の状態(State)と発生したイベント(Action)を受け取り、新しい状態を返す関数」のことを言う。

## 具体例

例えば、トグルのON/OFFを制御するための`useToggle`を考える。
State Reducerを使わない場合は、以下のような実装になる。

```ts
function useToggle() {
  const [on, setOn] = React.useState(false)

  const toggle = () => setOn(prev => !prev)
  const setOnTrue = () => setOn(true)
  const setOnFalse = () => setOn(false)

  return {
    on,
    toggle,
    setOnTrue,
    setOnFalse,
  }
}
```

この実装では、`useToggle`の内部で状態更新の方法が決まっており、利用側から状態更新の振る舞いを変更することはできない。

ここで、次のような仕様を追加したいとする。
**「トグルボタンを4回クリックしたら、それ以上ON/OFFを切り替えられないようにする」**

通常なら、利用側のコンポーネントに条件分岐を書くことになる。

```ts
function handleToggle() {
  if (clickSinceReset >= 4) return;

  toggle();
  setClickSinceReset(count => count + 1); // 切り替えた回数の記録
}
```

しかし、この方法では状態更新の制御ロジックが利用側に漏れてしまう。
