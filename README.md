# Reactデザインパターン

## 各デザインパターンのサマリ

- **01. HOC** (⚠️deprecated)
  - Hooksが登場してから、ほぼ使用機会が無くなっているので覚えなくて良い。
- **02. Provider** (❗important)
  - Context APIなどを利用して、コンポーネントツリーの上位から下位に状態や関数を共有する。
  - Prop Drillingを防ぐためのデザインパターン。
- **03. Presentation and Container** (❗important)
  - UIの表示担当と、状態管理やデータ取得などのロジック担当に役割を分離する。
- **04. React Hooks**
  - Hooksを利用して、関数コンポーネント内で状態管理や副作用などの機能を再利用可能なロジックとして切り出す。
- **05. Compound Components** (❗important)
  - 複数の関連するコンポーネントを組み合わせ、親コンポーネントで状態を共有しながら一貫性のあるUIを構築する。
- **06. Conditional Rendering**
  - 条件に応じて表示するコンポーネントやUIを切り替え、状況に応じた画面表示を実現する。
- **07. Render Props**
  - コンポーネントのPropsに関数を私、その関数を通じて状態やロジックを共有しながら、描画内容を利用側で柔軟に定義できるようにする。
- **08. State Reducer** (❗important)
  - 状態管理の更新ロジックをReducerとして切り出し、利用側からReducerをカスタマイズできるようにすることで、コンポーネントの振る舞いを柔軟に拡張できるようにする。
- **09. Controlled Components**
  - コンポーネントの状態を親コンポーネントからPropsとして受け取り、状態の変更も親コンポーネント側で管理する。
- **10. Extensible Styles**
  - Propsやスタイルの仕組みを通じて、利用側がコンポーネントの見た目を柔軟にカスタマイズできるようにする。
- **11. State Initializer**
  - コンポーネントの利用側から初期状態を利用できるようにし、初期状態へのリセット機能やリセット時のコールバックを提供する。

## 環境構築手順

```bash
npm create vite@latest react-design-patterns -- --template react-ts
cd react-design-patterns
npm install
npm run dev
```

## メモ (各デザインパターン配下のREADMEに移動予定)

1. `themeContext.ts`: Contextを作成する
2. `useTheme.ts`: Contextを取得する
3. `ThemeButton.tsx`: UIを表示する
4. `Provider.tsx`: 状態を管理・提供する
5. `App.tsx`: 全体を組みたてる

`useTheme`は状態を管理しているのではなく、Providerが管理している状態を取得しているだけ。
状態の管理・制御自体はProviderが行っている。
`useTheme`は必須というわけではない。(`ThemeButtons.tsx`を参照)

## References

- [Reactデザインパターン](https://zenn.dev/grooves/articles/a1d268ac45ed67)
- [Reactで学ぶデザインパターン](https://www.amazon.co.jp/React%E3%81%A7%E5%AD%A6%E3%81%B6%E3%83%87%E3%82%B6%E3%82%A4%E3%83%B3%E3%83%91%E3%82%BF%E3%83%BC%E3%83%B3-%E7%8F%BE%E5%A0%B4%E3%81%A7%E5%BD%B9%E7%AB%8B%E3%81%A4%E8%A8%AD%E8%A8%88%E6%80%9D%E8%80%83%E3%81%A8%E5%AE%9F%E8%A3%85%E3%83%86%E3%82%AF%E3%83%8B%E3%83%83%E3%82%AF-%E3%81%98%E3%81%AC%E3%82%84%E3%81%AC-ebook/dp/B0G43LFJNG/ref=sr_1_1?__mk_ja_JP=%E3%82%AB%E3%82%BF%E3%82%AB%E3%83%8A&sr=8-1)
