# hearing_detector_component.GetCurrentHearingData

> 要約: いま聞こえている emitter の hearing_data を返す。聞こえていなければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
# Returns the current hearing_data for the given emitter as heard by this detector.
# Fails if the detector is not currently detecting the given emitter.
GetCurrentHearingData<public>(Emitter:hearing_emitter_component)<transacts><decides>:hearing_data = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `検出箱の中の emitter / PassiveEmissionEnabled を false にした後` → `inside=fail passiveOff=fail`

## 仕様
- 実機（v43.12）: 検出箱の中の emitter でも、`PassiveEmissionEnabled` を false にした後でも `GetCurrentHearingData` は失敗（`inside=fail passiveOff=fail`）。
