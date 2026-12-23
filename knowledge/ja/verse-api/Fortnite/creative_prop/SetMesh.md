# creative_prop.SetMesh

> 要約: このインスタンスが使うメッシュを変更する。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Changes the Mesh used by this instance.
SetMesh<native><public>(Mesh:mesh)<transacts>:void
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

# 小道具のメッシュを差し替える。
setmesh_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}
    @editable
    NewMesh:?mesh = false

    OnBegin<override>()<suspends>:void =
        if (Mesh := NewMesh?):
            Prop.SetMesh(Mesh)
```
