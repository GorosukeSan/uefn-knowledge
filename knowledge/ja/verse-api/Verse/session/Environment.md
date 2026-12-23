# session.Environment

> 要約: 今のセッションの環境（Edit = UEFN から始めたセッション、Private = プレイテスト、Live = 公開版）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Simulation`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
(Session:session).Environment<native><public>()<transacts>:session_environment
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `session` の値に対して `X.Environment(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `UEFN のセッションで GetSession().Environment()` → `Edit`

## 仕様
- digest の `session_environment`: `Edit` = UEFN 内で始めたセッション、`Private` = プレイテスト、`Live` = 公開版。
- 片側だけ確認: UEFN のセッションで `Environment()` は `Edit`。`session_environment.Edit` と `=` で比べると true、`Live` とは false。

## 例
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Input }
using { /Verse.org/SpatialMath }
using { /Verse.org/SceneGraph }

IsLive():logic =
    if (GetSession().Environment() = session_environment.Live):
        return true
    false
```
