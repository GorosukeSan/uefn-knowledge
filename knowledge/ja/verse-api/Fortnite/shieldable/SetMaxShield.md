# shieldable.SetMaxShield

> 要約: オブジェクトの最大シールド量を設定する。値は 0.0 から無限大の範囲に制限され、現在のシールド量は新旧の最大値の比率に応じて増減する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Sets the maximum shield state of the object.
# * MaxShield will be clamped between 0.0 and Inf.
# * Current shield state will be scaled up or down based on the scale difference between the old and new MaxShield state.
SetMaxShield<public>(MaxShield:float)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetMaxShield(30) → SetShield(80)（上限を超える値）→ 戻す` → `max=30.000000 setShield80=30.000000 | restored max=100.000000 shield=0.000000`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Game }
using { /Fortnite.com/Characters }

setmaxshield_example := class(creative_device):
    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers()):
            if (Character := Player.GetFortCharacter[]):
                Check(Character)

    Check(Target:shieldable):void =
        Target.SetMaxShield(100.0)
```
