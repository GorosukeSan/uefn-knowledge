# Simulation.GetSession

> 要約: 今のセッションを返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Simulation`

## 宣言
```verse
# Returns the `session` corresponding to the current round.  The result can be used with `weak_map` to implement global variables.
# Note: may be changed in a future release to return a single instance per game. Round-local behavior should not be relied upon.
GetSession<native><public>()<reads>:session
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetSession().Environment()（プレイセッション中）` → `env=Edit`

## 例
```verse
using { /Verse.org/Simulation }
var Counts:weak_map(session, int) = map{}
Bump()<transacts>:void =
    if (N := Counts[GetSession()]):
        if (set Counts[GetSession()] = N + 1) {}
    else:
        if (set Counts[GetSession()] = 1) {}
```
