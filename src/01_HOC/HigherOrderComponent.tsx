/**
 * # HOCパターン
 * 
 * ## 概要
 * コンポーネントを引数として受け取り、新しい機能を追加した別のコンポーネントを生成する。
 * このパターンはReactの「継承よりも委譲」という考え方に基づいている。
 * 
 * ※ React 16.8でHooksが導入されて以降、HOCの使用機会はほぼ無い。
 * 
 * ## 主な用途
 * - 複数のコンポーネント間でロジックを再利用する
 * - サードパーティのサブスクリプションデータを使用するコンポーネント
 * - 同一のデザイン要素で異なるカードビューを強化
 * - ログインユーザーデータを必要とするアプリコンポーネント
 */

import type { ComponentType, FC } from 'react';

type BaseProps = {
  // 共通のプロップス
}

function HigherOrderComponent<P extends BaseProps>(
  WrappedComponent: ComponentType<P>
): FC<P> {
  // HOCが返すコンポーネント
  const EnhancedComponent: FC<P> = (props) => {
    // ここに共通のロジックを追加
    return <WrappedComponent {...props} />;
  }

  // デバッグしやすくするための表示名の設定
  const wrappedName = WrappedComponent.displayName || WrappedComponent.name || 'Component';
  EnhancedComponent.displayName = `HOC(${wrappedName})`;

  return EnhancedComponent;
}

export default HigherOrderComponent;