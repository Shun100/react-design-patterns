/**
 * # React Hooksパターン
 * 関数コンポーネントで状態やライフサイクルなどのReact機能を使用できるようにする仕組み。
 * React 18では、新しいフックとして`userId`や`useSyncExternalStore`, `useTransition`などが導入され、
 * パフォーマンスの最適化やサーバーサイドレンダリングのサポート強化が行われている。
 * 
 * ## 主な用途
 * - 状態管理 (useState, useReducer)
 * - 副作用の管理 (useEffect, useLayoutEffect)
 * - コンテキストへのアクセス (useContext)
 * - メモ化による最適化 (useMemo, useCallback)
 * - 参照の保持 (useRef)
 * - カスタムフックを通じたロジックの再利用
 */

import useProfile from "./hooks/useProfile";

function Profile({ userId }: { userId: string }) {
  const { user, loading, error } = useProfile(userId);

  return (
    <div>
      <h1>{user?.username}</h1>
      <h1>{user?.email}</h1>
      {
        loading && <p>読み込み中...</p>
      }
      {
        error && <p>{error}</p>
      }
    </div>
  );
}

export default Profile;
