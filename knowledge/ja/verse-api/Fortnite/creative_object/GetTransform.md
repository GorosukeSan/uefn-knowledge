# creative_object.GetTransform

> 要約: `creative_object` のトランスフォームを cm 単位で返す。破棄された可能性がある場合は先に `creative_object.IsValid` を確認する必要があり、でないと実行時エラーになる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the transform of the `creative_object` with units in cm. You must check `creative_object.IsValid` before calling this if there is a possibility the object has been disposed or destroyed by gameplay.
# Otherwise a runtime error will result.
GetTransform<override>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)transform = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 注意点
- 破棄済みで呼ぶと実行時エラー。先に `IsValid` を確認する
