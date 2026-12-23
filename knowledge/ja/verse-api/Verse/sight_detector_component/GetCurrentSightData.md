# sight_detector_component.GetCurrentSightData

> 要約: いま見えている emitter の sight_data を返す。見えていなければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Perception`

## 宣言
```verse
# Returns the current sight_data for the given emitter as seen by this detector.
# Fails if the detector is not currently detecting the given emitter.
GetCurrentSightData<public>(Emitter:sight_emitter_component)<transacts><decides>:sight_data = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `前方 500 の箱 / PassiveEmissionEnabled を false にした後` → `inCone=clarity=1.000000 pos=(L=-1200.000000,U=2000.000000,F=500.000000) passiveOff=fail`

## 仕様
- 実機（v43.12）: 前方 500 の箱では `clarity=1.000000 pos=(…F=500)` で成功し、`PassiveEmissionEnabled` を false にした後は失敗。
