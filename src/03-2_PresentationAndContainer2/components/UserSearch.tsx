type Props = {
  keyword: string;
  onKeywordChange: (keyword: string) => void;
};

/**
 * Presentational Component
 * 
 * 検索フォームの描画「のみ」を担当する。
 * 検索処理そのものは行わず、入力された値をContainerに通知する。
 */
function UserSearch({
  keyword,
  onKeywordChange,
}: Props) {
  return (
    <input
      type="search"
      placeholder="ユーザー名・メールアドレスで検索"
      value={keyword}
      onChange={(e) => onKeywordChange(e.target.value)}
    />
  );
}

export default UserSearch;