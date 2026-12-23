# campfire_device.Extinguish

> 要約: このデバイスの火を消す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Extinguishes this device.
Extinguish<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、呼んだ操作と Lit / Extinguished イベントが一致（消えているときの Extinguish は出ない））: `イベントを Subscribe → Extinguish(P) → Light(P) → AddWood → Extinguish(P) → Disable → Enable → Light(P)、届いたイベントの並び` → `firstExtinguish=[] then=lit,extinguished,disabled,enabled,lit`
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: 消えている火に呼んでも ExtinguishedEvent は出ない。
- 片側だけ確認（v44.00 実機）: `Extinguish → Light → AddWood → Disable → Light → Enable → Light → Extinguish。イベントの累計` → `| start: en=0 dis=0 lit=0 ext=0 pulse=0 enter=0 | ext: en=0 dis=0 lit=0 ext=0 pulse=0 enter=0 | light: en=0 dis=0 lit=1 ext=0 pulse=1 enter=0 | lightAgain: en=0 dis=0 lit=1 ext=0 pulse=2 enter=0 | wood: en=0 dis=0 lit=1 ext=0 pulse=3 enter=0 | off: en=0 dis=1 lit=1 ext=0 pulse=3 enter=0 | lightOff: en=0 dis=1 lit=1 ext=0 pulse=3 enter=0 | on: en=1 dis=1 lit=1 ext=0 pulse=3 enter=0 | lightOn: en=1 dis=1 lit=2 ext=0 pulse=4 enter=0 | ext2: en=1 dis=1 lit=2 ext=1 pulse=4 enter=0 `

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# このデバイスの火を消す。
extinguish_example := class(creative_device):
    @editable
    Target:campfire_device = campfire_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Extinguish(Agent)
```
