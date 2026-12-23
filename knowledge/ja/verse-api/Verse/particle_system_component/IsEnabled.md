# particle_system_component.IsEnabled

> 要約: パーティクルが有効なら成功。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Succeeds if the component is enabled, fails if it’s disabled.
IsEnabled<override><native>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `レベル内の最初の particle_system_component で 既定 → Disable → Enable（最後に元へ戻す）` → `none in level`

## 例
```verse
using { /Verse.org/SceneGraph }

Describe(P:particle_system_component):string =
    if (P.IsEnabled[]) then "on" else "off"
```
