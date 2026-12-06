# creative_prop.SetDynamic

> 要約: `creative_prop` がダイナミック（物理関数の影響を受ける状態）かどうかを設定する。物理が無効、または FortPhysicsComponent を持たないプロップでは何も起こらない。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Set whether a ‘creative_prop’ is dynamic (affected by physics functions). Will not do anything if physics is disabled OR the prop does not have a FortPhysicsComponent.
SetDynamic<native><public>(Dynamic:logic):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- 物理無効、または FortPhysicsComponent がないと効果なし
