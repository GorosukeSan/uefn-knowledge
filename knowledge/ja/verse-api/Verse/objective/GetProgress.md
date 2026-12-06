# objective.GetProgress

> 要約: 進捗を表す `message`（例: `"3 / 10"`）を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Returns a `message` describing progress, for example `"3 / 10"`.
GetProgress<native><native_callable><public>()<reads>:message
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `上書きした GetProgress を 2 回進める前後で Localize` → `before="0 / 10" after2="2 / 10"`
