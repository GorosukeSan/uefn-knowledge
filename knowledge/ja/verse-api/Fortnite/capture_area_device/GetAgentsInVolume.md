# capture_area_device.GetAgentsInVolume

> 要約: エリアの中にいる agent の一覧を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns an array of agents that are currently occupying the Capture Area.
GetAgentsInVolume<public>()<reads>:[]agent = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetAgentsInVolume の数とプレイヤー数` → `count=0 players=1`（プレイヤーが装置から遠かった。そばへ移して取り直し）
- 片側だけ確認（v44.00 実機）: `1 人目をエリアの中心から (0.0,0.0,150.0) ずらして TeleportTo し、数と IsInArea を読む。戻してもう一度読む` → `offset=(0.000000,0.000000,150.000000) teleported=true inside:[count=1 isIn(Mover)=true isIn(Other)=true] returned=true after:[count=0 isIn(Mover)=false]`
- 片側だけ確認（v44.00 実機）: `1 人目をエリアの中心から (150.0,0.0,150.0) ずらして TeleportTo し、数と IsInArea を読む。戻してもう一度読む` → `offset=(150.000000,0.000000,150.000000) teleported=true inside:[count=1 isIn(Mover)=true isIn(Other)=true] returned=true after:[count=0 isIn(Mover)=false]`
- 片側だけ確認（v44.00 実機）: `1 人目をエリアの中心から (0.0,150.0,300.0) ずらして TeleportTo し、数と IsInArea を読む。戻してもう一度読む` → `offset=(0.000000,150.000000,300.000000) teleported=true inside:[count=1 isIn(Mover)=true isIn(Other)=true] returned=true after:[count=0 isIn(Mover)=false]`
<!-- CHK:BEGIN -->

## 注意点
- エリアの中心の床の高さちょうどへ `TeleportTo` すると失敗した。上へ 150 ずらすと成功した。確かめに使うときは、少し上へ飛ばす。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# エリアの中にいる agent の一覧を返す。
getagentsinvolume_example := class(creative_device):
    @editable
    Target:capture_area_device = capture_area_device{}

    OnBegin<override>()<suspends>:void =
        Agents := Target.GetAgentsInVolume()
        Print("GetAgentsInVolume: {Agents.Length} 人")
```
