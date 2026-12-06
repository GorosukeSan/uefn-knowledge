# fort_trace_weapon_component.BeginFire

> 要約: 武器の発射を開始する。使用者が発射入力を押し続けた状態と同じ。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Armory`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Begins firing the weapon, as if the wielder had pressed the fire input and kept holding it.
BeginFire<native><public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）
