# healing_args

> 要約: `Heal`に「誰が、何で、どれだけ」をまとめて渡すための構造体です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Game`

## 使いどころ
味方を回復させた人に点を付ける、支援役の回復量を数える、といったときに使います。量だけなら`Character.Heal(20.0)`で足ります。次の例は、ボタンを押した人が周りを回復するdeviceです。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }

# ボタンを押した人が、エリアの中にいる全員を回復する
medic_station_device := class(creative_device):
    @editable
    Button:button_device = button_device{}

    @editable
    HealArea:volume_device = volume_device{}

    @editable
    HealAmount:float = 25.0

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Healer:agent):void =
        for:
            Agent : HealArea.GetAgentsInVolume()
            Target := Agent.GetFortCharacter[]
        do:
            Args := healing_args:
                Instigator := option{Healer.GetInstigator()}
                Amount := HealAmount
            Target.Heal(Args)
```

`Instigator`には`agent`をそのまま入れられないので、`GetInstigator()`で変換します。受け取る側は[healing_result](../healing_result/README.md)の`Instigator`で読めます。

## 宣言
```verse
# Parameters for common healing functions on Fortnite objects.
healing_args<native><public> := struct:
    # Player, agents, etc. that instigated the healing of the object.
    Instigator<native><public>:?game_action_instigator = external {}

    # Player, weapon, vehicle, etc. that healed the object.
    Source<native><public>:?game_action_causer = external {}

    # Amount of healing to apply to the object.
    Amount<native><public>:float
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Instigator` | `?game_action_instigator` | 回復させた人。`Agent.GetInstigator()`で作ります。 |
| `Source` | `?game_action_causer` | 回復させた物。省けます。 |
| `Amount` | `float` | 回復の量。 |
