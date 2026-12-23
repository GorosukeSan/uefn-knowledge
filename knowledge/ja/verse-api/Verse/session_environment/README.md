# session_environment

> 要約: セッションの環境を表す enum（Edit / Private / Live）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Simulation`

## 宣言
```verse
# Specifies what type of environment the current session is in.
session_environment<native><public> := enum:
    # The current session is in an Edit environment for an experience, such as a session started within UEFN.
    Edit
    # The current session is in a Private environment for an experience, such as a playtest.
    Private
    # The current session is in a Live environment for an experience.
    Live
```

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Environment() を session_environment.Edit / Live と = で比べる` → `isEdit=true isLive=false`

## 仕様
- `Edit`: UEFN 内で始めたセッション。`Private`: プレイテスト。`Live`: 公開版（digest の説明）。
- 片側だけ確認: UEFN のセッションで `Edit` と `=` が true、`Live` と `=` が false。
