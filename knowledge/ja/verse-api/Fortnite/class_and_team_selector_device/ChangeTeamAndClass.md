# class_and_team_selector_device.ChangeTeamAndClass

> 要約: `Agent` のチームとクラスを変更する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Changes the `Agent`'s team and class.
ChangeTeamAndClass<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `チームの番号 → ChangeTeam(P) → ChangeSelectorTeam(P) → ChangeClass(P) → ChangeTeamAndClass(P) の各段のチームの番号 → 元のチームへ戻す` → `team0=0 changeTeam=0 changeSelectorTeam=0 changeClass=0 changeTeamAndClass=0 restore=ok->0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# `Agent` のチームとクラスを変更する。
changeteamandclass_example := class(creative_device):
    @editable
    Target:class_and_team_selector_device = class_and_team_selector_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.ChangeTeamAndClass(Agent)
```
