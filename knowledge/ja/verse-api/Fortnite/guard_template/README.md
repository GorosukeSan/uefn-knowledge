# guard_template

> 要約: The entity prefab for a creator customizable guard
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@export_metadata {Category := "NavigationRequirements"; Key := "Phoebe"; Value := ""}
@experimental
# The entity prefab for a creator customizable guard
guard_template<public> := class<concrete>(entity):
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 実機での挙動
（未検証）
