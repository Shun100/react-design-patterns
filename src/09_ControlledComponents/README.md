# Controlled Components

フォーム要素の値をReactの状態で管理する手法。

通常のHTMLでは、`input`などのフォーム要素自身が入力値を保持する。
一方で、Controlled Componentsでは、ReactのStateを入力値の唯一の情報源として扱う。

## 1. 基本的な仕組み

主に次の2つの仕組みで実現する。

- `value`属性にReactのStateを渡して、入力値を制御する。
- `onChange`イベントで入力値を取得し、Stateを更新する。

## 2. サンプルコード

ユーザー名を入力するシンプルなフォームの実装例
