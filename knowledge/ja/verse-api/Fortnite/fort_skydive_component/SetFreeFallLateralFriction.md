# fort_skydive_component.SetFreeFallLateralFriction

> 要約: FreeFallLateralFriction を設定する（公開フィールド FreeFallLateralFriction で読める）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetFreeFallLateralFriction<native><public>(NewFreeFallLateralFriction:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_skydive_component.SetFreeFallLateralFriction(0.2) → FreeFallLateralFriction を読み返す → 戻す` → `before=0.800000 afterSet=0.200000 restored=0.800000`

## 仕様（宣言）
- そのフィールドの `@editable_number` は最小 0.000000・最大 100.000000（digest）。この範囲の外の値を `SetFreeFallLateralFriction` に渡したときの扱いは実機では未確認。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# FreeFallLateralFriction を設定する（公開フィールド FreeFallLateralFriction で読める）。
setfreefalllateralfriction_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_skydive_component]
        then:
            Comp.SetFreeFallLateralFriction(2.0)
```
