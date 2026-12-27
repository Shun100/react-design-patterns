# Extensible Styles

コンポーネントがデフォルトのスタイルを持ちつつ、利用側のコンポーネントからスタイルを拡張・上書きできるようにする。

## 1. 基本構造

コンポーネントに`styles`などのPropsを用意し、利用側からスタイルオブジェクトを渡せるようにする。
例えば、以下のような使い方を実現する。

```tsx
// デフォルトスタイル
<Button>Default Button</Button>

// 背景色を変更
<Button styles={{ backgroundColor: 'blue' }}>Blue Button</Button>

// 背景色と文字色を変更
<Button styles={{ backgroundColor: 'green', color: 'white' }}>Green Button</Button>
```

## 2. サンプルコード

デフォルトのスタイルを持つButtonコンポーネントを実装する。
