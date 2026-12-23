# radio_device.UnregisterAll

> 要約: 以前に登録したすべてのエージェントを、ラジオがオーディオを再生する対象から外す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Removes all previously registered agents as targets for the Radio to play audio from
UnregisterAll<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Register(P) → Play → 0.3 秒 → Stop → Hide → Show → Unregister(P) → UnregisterAll` → `no error`
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `beacon・map_indicator・hud_controller・barrier・radio・signal_remote の Enable / Disable を 2 回ずつ、一覧に入れる・外すを続けて呼ぶ（実行時エラーが出ないか）` → `all called`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

unregisterall_example := class(creative_device):
    @editable
    Device:radio_device = radio_device{}

    OnBegin<override>()<suspends>:void =
        Device.UnregisterAll()
```
