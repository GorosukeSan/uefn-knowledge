# quest_participant_info.SetReceive

> 要約: `Receive` を設定する。この情報を持つクエストの報酬受取人として、この参加者を登録または解除する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Sets `Receive`, enrolling or withdrawing this participant as a reward recipient of the quest that holds this info.
SetReceive<final><public>(InReceive:logic)<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `単体の info で SetReceive(false) → (true)` → `afterFalse=c=1o=1r=0 afterTrue=c=1o=1r=1`

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

StopReceiving(Info:quest_participant_info)<transacts>:void =
    Info.SetReceive(false)
```
