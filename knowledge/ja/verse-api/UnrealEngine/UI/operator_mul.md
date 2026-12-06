# UI.operator'*'

> 要約: vector2 と float（どちらが先でもよい）の掛け算。vector2i と int も。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by component-wise multiplication of `Left` and `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'*'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2, Right:float)<computes>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2` by multiplying the components of `Right` by `Left`.
(/UnrealEngine.com/Temporary/UI:)operator'*'<public>(Left:float, Right:(/UnrealEngine.com/Temporary/UI:)vector2)<computes>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by multiplying the components of `Left` by `Right`.
(/UnrealEngine.com/Temporary/UI:)operator'*'<public>(Left:(/UnrealEngine.com/Temporary/UI:)vector2i, Right:int)<computes>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}

@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by multiplying the components of `Right` by `Left`.
(/UnrealEngine.com/Temporary/UI:)operator'*'<public>(Left:int, Right:(/UnrealEngine.com/Temporary/UI:)vector2i)<computes>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}
```

- オーバーロード: 4 個

## 性質（宣言から）
- `<computes>`: 純粋な計算
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(3,4)*2 / 0.5*(3,4) / (3,4)i*3` → `vf=(X=6.000000,Y=8.000000) fv=(X=1.500000,Y=2.000000) vi=(X=9,Y=12)`
