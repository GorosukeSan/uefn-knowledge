# vfx_creator_device

> 要約: 粒子の形や色を詳細パネルで決めて、自分のエフェクトを作るデバイスです。その場で出すことも、プレイヤーに付けることもできます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
Niagaraを使わずに、オーラや煙などの簡単なエフェクトを作りたいときに使います。用意されたものから選ぶだけでよければ[vfx_spawner_device](../vfx_spawner_device/README.md)が手軽です。凝った物はNiagaraで作ります（[Niagaraとキャラクターのエフェクト](../../../uefn/03_UI_Presentation/NiagaraAndCharacterVFX.md)）。

## 使い方
祭壇に触れた人に、10秒だけオーラを付けます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

altar_aura_device := class(creative_device):

    @editable
    Altar:button_device = button_device{}

    # Stick to Player をオンにしておく
    @editable
    Aura:vfx_creator_device = vfx_creator_device{}

    @editable
    AuraSeconds:float = 10.0

    OnBegin<override>()<suspends>:void =
        loop:
            Agent := Altar.InteractedWithEvent.Await()
            spawn{GiveAura(Agent)}

    # 人ごとに 10 秒を数える
    GiveAura(Agent:agent)<suspends>:void =
        Aura.Begin(Agent)
        Sleep(AuraSeconds)
        Aura.End(Agent)
```

待つ処理を`spawn`しているので、10秒の間にほかの人が触れても、その人にもオーラが付きます。同じ人が途中で触れ直した場合は、最初に触れてから10秒で消えます。

人を渡す関数は、詳細パネルの「プレイヤーに付着」（*Stick to Player*）をオンにしたときだけ働きます。デフォルトはオフです。「有効時にエフェクトを開始」（*Start Effects When Enabled*）はデフォルトでオンなので、触れるまで何も出したくないときはオフにします。どの関数も成否を返さないので、「何も起きない」ときはまず「プレイヤーに付着」を見ます。

| したいこと | デバイスの場所 | 1人 | 全員 |
| --- | --- | --- | --- |
| 出す | `Begin()` | `Begin(Agent)` | `BeginForAll()` |
| 止める | `End()` | `End(Agent)` | `EndForAll()` |
| 出す・止めるを切り替える | `Toggle()` | `Toggle(Agent)` | `ToggleForAll()` |
| その場で固める・また動かす | `TogglePause()` | `TogglePause(Agent)` | `TogglePauseForAll()` |

### 外して、元の場所に戻す
`End`はエフェクトを止めます。`Remove`は人から外したうえで、デバイスの場所で流し続けます。「持っていた聖火を台に戻す」ような見せ方なら`Remove`、消したいだけなら`End`です。

出ているかどうかを返す関数はないので（v44.10）、`Toggle`を何か所からも呼ぶと、どちらの状態か分からなくなります。状態を決めたい所では`Begin`と`End`を使います。

## 宣言
```verse
# Used to create and customize your own visual effects. This is more flexible than the `vfx_spawner_device`, which gives you a selection of pre-made visual effects to choose from but limits how much you can customize or change those effects.
vfx_creator_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Toggles between `Enable` and `Disable`.
    ToggleEnabled<public>():void = external {}

    # Starts playing the effect.
    Begin<public>():void = external {}

    # Starts the effect at `Agent`'s location. This option is only valid if *Stick to Player* is enabled.
    Begin<public>(Agent:agent):void = external {}

    # Starts the effect at every `agent`'s location. This option is only valid if *Stick to Player* is enabled.
    BeginForAll<public>():void = external {}

    # Ends playing the effect.
    End<public>():void = external {}

    # Ends the effect at `Agent`'s location. This option is only valid if *Stick to Player* is enabled.
    End<public>(Agent:agent):void = external {}

    # Ends the effect at every `agent`'s locations. This option is only valid if *Stick to Player* is enabled.
    EndForAll<public>():void = external {}

    # Toggles between `Begin` and `End`.
    Toggle<public>():void = external {}

    # Toggles between `Begin` and `End`.
    Toggle<public>(Agent:agent):void = external {}

    # Toggles between `BeginForAll` and `EndForAll`.
    ToggleForAll<public>():void = external {}

    # Pauses the effect if the effect is running. If the effect is paused, unpauses the effect. Pausing an effect causes the effect to freeze in place.
    TogglePause<public>():void = external {}

    # Pauses the effect at `Agent`'s locations if it is playing, or resumes the effect if it is paused.
    # When paused the effect freezes in place.
    TogglePause<public>(Agent:agent):void = external {}

    # Pauses the effect at every `agent`'s locations if it is playing, or resumes the effect if it is paused.
    # When paused the effect freezes in place.
    TogglePauseForAll<public>():void = external {}

    # Removes the effect from `Agent` and continues playing at the device location. This option is only valid if *Stick to Player* is enabled.
    Remove<public>(Agent:agent):void = external {}

    # Removes the effect for every `agent` and continues playing at the device location. This option is only valid if *Stick to Player* is enabled.
    RemoveFromAll<public>():void = external {}

    # Spawns the effect at `Agent`'s location. This option is only valid if *Stick to Player* is enabled.
    SpawnAt<public>(Agent:agent):void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。 |
| `ToggleEnabled` | 有効と無効を切り替える。 |
| `Begin` | 出し始める。`Agent`を渡すと、その人の位置で出す（*Stick to Player*がオンのときだけ）。 |
| `BeginForAll` | 全員の位置で出し始める（*Stick to Player*がオンのときだけ）。 |
| `End` | 止める。`Agent`を渡すと、その人の分だけ（*Stick to Player*がオンのときだけ）。 |
| `EndForAll` | 全員の分を止める（*Stick to Player*がオンのときだけ）。 |
| `Toggle` | `Begin`と`End`を切り替える。 |
| `ToggleForAll` | `BeginForAll`と`EndForAll`を切り替える。 |
| `TogglePause` | その場で固めるか、また動かす。`Agent`を渡すと、その人の分だけ。 |
| `TogglePauseForAll` | 全員の分を、その場で固めるか、また動かす。 |
| `Remove` | 渡した人から外し、デバイスの場所で流し続ける（*Stick to Player*がオンのときだけ）。 |
| `RemoveFromAll` | 全員から外し、デバイスの場所で流し続ける（*Stick to Player*がオンのときだけ）。 |
| `SpawnAt` | 渡した人の位置にエフェクトを出す（*Stick to Player*がオンのときだけ）。 |

## 関連
- [Niagaraとキャラクターのエフェクト](../../../uefn/03_UI_Presentation/NiagaraAndCharacterVFX.md)
