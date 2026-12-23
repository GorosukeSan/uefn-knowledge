# light_component.IsEnabled

> 要約: ライトが有効なら成功。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Succeeds if the component is enabled, fails if it's disabled.
IsEnabled<native><override>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `sphere_light_component の 既定 → Disable → Enable` → `default=on afterDisable=off afterEnable=on`
- 片側だけ確認（v44.00 実機）: `entity に付けていない sphere_light_component で IsEnabled / Disable` → `notInScene default=off afterDisable=off`

## 例
```verse
using { /Verse.org/SceneGraph }

CountOn(Lights:[]light_component):int =
    var N:int = 0
    for (L : Lights):
        if (L.IsEnabled[]):
            set N += 1
    N
```
