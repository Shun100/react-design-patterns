# Compound Componentパターン

## 概要

複数のReactコンポーネントを組み合わせて、1つのまとまったUIを構築するデザインパターン。

## 代表的な例

- タブ
- アコーディオン
- ドロップダウンメニュー
- セレクトボックス
- モーダル

## 具体例で理解する

### 1. Compound Patternを使わない場合

例えば、タブコンポーネントを作るとする。
一般的には、タブの情報をPropsで渡す設計が考えられる。

```tsx
<Tabs
  tabs={["Home", "Profile", "Settings"]}
  activeTab="Home"
  onChange={handleChange}
/>
```

この方法でも問題は無いが、コンポーネント側がUIの構造を決めてしまう。
例えば、タブの中にアイコンを追加したい場合（正にlynxでもあった！）や、タブの配置を変更したい場合などに、準なん②対応できない。

### 2. Compound Patternを使った場合

親コンポーネントの中に複数の子コンポーネントを配置する。

```tsx
<Tabs>
  <Tabs.list>
    <Tabs.Tab value="home">Home</Tabs.Tab>
    <Tabs.Tab value="profile">Profile</Tabs.Tab>
    <Tabs.Tab value="settings">Settings</Tabs.Tab>
  </Tabs.list>

  <Tabs.Panel value="home">Home Content</Tabs.Panel>

  <Tabs.Panel value="profile">Profile Content</Tabs.Panel>

  <Tabs.Panel value="settings">Settings Content</Tabs.Panel>
</Tabs>
```

より柔軟に、よりHTMLに近い構造でUIを組み立てられる。

## サンプルコードの構造

- `Tabs`: 画面全体のタブ領域
- `TabList`: タブボタンの横並び領域
- `Tab`: 個々のタブボタン
- `TabPanel`: 選択されたタブの表示領域

```mermaid
flowchart TB
  A["Tabs<br/>タブ全体のコンテナ"]

  subgraph UI["画面上のUI"]
      direction TB

      subgraph LIST["TabList"]
          direction LR
          T1["Tab 1<br/>タブ1"]
          T2["Tab 2<br/>タブ2"]
          T3["Tab 3<br/>タブ3"]
          T4["Tab 4<br/>無効"]
      end

      subgraph CONTENT["TabPanel"]
          P1["タブ1の内容<br/>Home Content"]
          P2["タブ2の内容<br/>Profile Content"]
          P3["タブ3の内容<br/>Settings Content"]
          P4["タブ4の内容<br/>非表示"]
      end
  end

  A --> LIST
  A --> CONTENT

  T1 -. "id = tab1" .-> P1
  T2 -. "id = tab2" .-> P2
  T3 -. "id = tab3" .-> P3
  T4 -. "id = tab4" .-> P4

  style A fill:#2563eb,color:#fff
  style LIST fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
  style CONTENT fill:#f1f5f9,stroke:#64748b,color:#1e293b
  style T1 fill:#2563eb,color:#fff
  style T2 fill:#fff,stroke:#94a3b8,color:#334155
  style T3 fill:#fff,stroke:#94a3b8,color:#334155
  style T4 fill:#e5e7eb,color:#9ca3af
  style P1 fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
  style P2 fill:#fff,stroke:#94a3b8,color:#334155
  style P3 fill:#fff,stroke:#94a3b8,color:#334155
  style P4 fill:#e5e7eb,color:#9ca3af
```
