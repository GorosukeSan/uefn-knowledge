# creative_prop.SetMaterial

> 要約: このインスタンスのメッシュのマテリアルを変更する。`Index` でメッシュ要素を指定でき、省略時は0番。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Changes the Material of the Mesh used by this instance. Optionally can specify which Mesh element index to apply the material to, otherwise defaults to the 0 (default) Mesh element
SetMaterial<native><public>(Material:material, ?Index:int = external {})<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }
using { /Verse.org/Assets }

# 小道具のマテリアルを差し替える。Index を省くと 0 番に入る。
setmaterial_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}
    @editable
    NewMaterial:?material = false

    OnBegin<override>()<suspends>:void =
        if (Material := NewMaterial?):
            Prop.SetMaterial(Material)
```
