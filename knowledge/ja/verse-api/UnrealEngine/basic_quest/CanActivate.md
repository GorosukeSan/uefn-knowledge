# basic_quest.CanActivate

> 要約: このクエストを有効化できるなら成功する。クエスト自身のエラーと、内側の `Objective` の `CanActivate` のエラーを連結して返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Succeeds if this quest may be activated: this quest's own errors concatenated with the inner `Objective`'s `CanActivate` errors.
CanActivate<override><native><native_callable>()<reads>:result(void, [](/Verse.org:)Progression.objective_error)
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Activate の前と後の CanActivate` → `before=ok afterActivate=ok`

## 例
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

canactivate_example := class<abstract>(basic_quest):
    CanActivate<override>()<reads>:result(void, []objective_error) =
        (super:)CanActivate()
```
