# healthful.GetHealth

> 要約: オブジェクトの現在の体力を返す。値は0.0から`GetMaxHealth`の間。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Game`

## 宣言
```verse
# Returns the health state of the object. This value will be between 0.0 and `GetMaxHealth`
GetHealth<public>()<transacts>:float
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- v44.00: `SetHealth(37) → GetHealth → 戻す` → `set37=37.000000 restored=100.000000`
- v44.00: `体力 150/200・シールド 40/150 にして Damage(60) → Heal(70)` → 130 / 0（DamagedShieldEvent 40・DamagedEvent 20）→ 200 / 0（HealedEvent 70）

## 例
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# オブジェクトの現在の体力を返す。値は0.0から`GetMaxHealth`の間。
gethealth_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            Value := Character.GetHealth()
            Print("GetHealth の値: {Value}")
```
