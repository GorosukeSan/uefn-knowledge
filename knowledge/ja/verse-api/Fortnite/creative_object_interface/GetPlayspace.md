# creative_object_interface.GetPlayspace

> 要約: `CreativeObject` が属する `fort_playspace` を返す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the `fort_playspace` that `CreativeObject` belongs to.
(CreativeObject:creative_object_interface).GetPlayspace<native><public>()<transacts>:fort_playspace
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `creative_object_interface` の値に対して `X.GetPlayspace(...)` と呼ぶ

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# オブジェクトが属するプレイスペースを取り、参加者数を数える。
getplayspace_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Playspace := Prop.GetPlayspace()
        Print("プレイヤー: {Playspace.GetPlayers().Length} 人")
```
