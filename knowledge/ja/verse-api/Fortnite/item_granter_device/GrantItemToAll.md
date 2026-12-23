# item_granter_device.GrantItemToAll

> 要約: エージェントを指定せずにアイテムを付与する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Grants an item without requiring an agent reference.
# This only works when *Receiving Players* is set to *All* or *Team Index*.
GrantItemToAll<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 挙動のまとめ
- 以下の実機の値は、アイテムを 1 つも登録していない granter（置いたまま）での結果。
- イベント 0 回、プレイヤーの持ち物の数も変わらない。
- 全員へ配るので、ItemGrantedEvent はプレイヤーごとに 1 回出ると考えられる（未検証）。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `イベントを購読して GrantItemToAll` → `granted=0 withCount=0 lastCount=-99 index=0`

## 注意点
- *Receiving Players*が*All*または*Team Index*のときだけ機能する。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# エージェントを指定せずにアイテムを付与する。
grantitemtoall_example := class(creative_device):
    @editable
    Target:item_granter_device = item_granter_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.GrantItemToAll()
```
