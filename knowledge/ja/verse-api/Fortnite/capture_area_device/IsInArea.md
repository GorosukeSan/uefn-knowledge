# capture_area_device.IsInArea

> 要約: agent がエリアの中にいれば成功する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Is true when `Agent` is in the Capture Area.
IsInArea<public>(Agent:agent)<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `IsInArea[P]（プレイヤーはエリアの外）` → `inArea=false`（プレイヤーが装置から遠かった。そばへ移して取り直し）
<!-- CHK:BEGIN -->

## 注意点
- エリアの中心の床の高さちょうどへ `TeleportTo` すると失敗した。上へ 150 ずらすと成功した。確かめに使うときは、少し上へ飛ばす。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# agent がエリアの中にいれば成功する。
isinarea_example := class(creative_device):
    @editable
    Target:capture_area_device = capture_area_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Target.IsInArea[Agent]):
            Print("IsInArea が成功した")
        else:
            Print("IsInArea が失敗した")
```
