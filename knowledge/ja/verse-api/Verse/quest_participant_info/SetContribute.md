# quest_participant_info.SetContribute

> 要約: `Contribute` を設定する。この情報を持つクエストへの貢献者として、この参加者を登録または解除する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Sets `Contribute`, enrolling or withdrawing this participant's contribution on the quest that holds this info.
SetContribute<final><native><public>(InContribute:logic)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `単体の info と、Join 済み membership の Info で SetContribute(false)` → `default=c=1o=1r=1 after=c=0o=1r=1 member c=0o=1r=1 inColl=c=0o=1r=1 log=[Q.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin]`

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

StopContributing(Info:quest_participant_info)<transacts>:void =
    Info.SetContribute(false)
```
