# basic_quest.SetObjective

> 要約: `Objective` を書き込み、貢献しているエージェントを移し、クエストがまだ進行中なら新しい目標を有効化する。新しい目標がすでに完了していれば、このクエストも完了させる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Writes `Objective`, moves the contributing agents across and activates it if this quest is still running; completes this quest if the new objective is already complete.
SetObjective<override><native><final>(InObjective:(/Verse.org:)Progression.objective)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Activate した quest に、RequiredProgress 0（最初から完了）の objective を SetObjective` → `complete=t log=[activate,complete(succeed)]`

## 例
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Assign(Q:basic_quest, O:objective)<transacts>:void =
    Q.SetObjective(O)
```
