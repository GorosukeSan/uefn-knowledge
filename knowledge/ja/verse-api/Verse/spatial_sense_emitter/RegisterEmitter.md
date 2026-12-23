# spatial_sense_emitter.RegisterEmitter

> 要約: 知覚システムに emitter として登録する。component でない・登録済みなら失敗。戻り値を Cancel で解除。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
# Enrolls this emitter in the spatial perception system so detectors can find it. Fails if the implementer is not a `component`, or is already enrolled. Cancel the returned cancelable to unenroll.
RegisterEmitter<final><public>()<transacts><decides>:cancelable = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `component の emitter で RegisterEmitter[] → もう一度 → Cancel 後にもう一度` → `first=ok again=fail afterCancel=ok`
- 片側だけ確認（v44.00 実機）: `component でないクラス / entity に足していない component で RegisterEmitter[]` → `plainClass=fail notAdded=fail`

## 例
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

Enroll(Emitter:spatial_sense_emitter)<transacts>:?cancelable =
    if (Registration := Emitter.RegisterEmitter[]):
        option{Registration}
    else:
        false
```
