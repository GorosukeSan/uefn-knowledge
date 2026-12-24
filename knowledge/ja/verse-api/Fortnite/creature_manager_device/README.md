# creature_manager_device

> 要約: クリーチャーの体力・攻撃・速さなどを、種類ごとに変えるデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
クリーチャーを出すのは[creature_spawner_device](../creature_spawner_device/README.md)や[creature_placer_device](../creature_placer_device/README.md)で、こちらは出てくる相手の強さを決めます。1台が受け持つのは1種類なので、強さを変えたい種類の数だけ置きます。

## 使い方
次の例は、参加人数に合わせて敵を硬くします。1人増えるごとに体力を50ずつ足し、4人以上なら足も少し速くします。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

creature_scaling_device := class(creative_device):

    @editable
    Manager:creature_manager_device = creature_manager_device{}

    @editable
    Spawner:creature_spawner_device = creature_spawner_device{}

    @editable
    StartButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Spawner.Disable()
        StartButton.InteractedWithEvent.Await()
        PlayerCount := GetPlayspace().GetPlayers().Length
        # 出し始める前に決めておく
        set Manager.MaxHealth = option{100 + PlayerCount * 50}
        if (PlayerCount >= 4):
            set Manager.MovementSpeed = option{1.2}
        else:
            set Manager.MovementSpeed = false
        Spawner.Enable()
```

強さが変わるのは、「クリーチャーの種類」（*Creature Type*）で選んだ種類だけです。デフォルトは「デビル」（*Fiend*）です。一方、スポナー側のデフォルトは、いろいろな種類が混ざる「キューブランダム」（*Cube Random*）です。例の通りに全員を硬くするには、スポナーの「クリーチャーの種類」も1種類に決め、同じ物を選びます。

値はどれも`?int`や`?float`です。`option{200}`を入れると上書きされ、`false`に戻すと元の強さになります。「速さだけ変えて、体力は元のまま」といった変え方ができます。

`MovementSpeed`は速さそのものではなく倍率です。`1.0`が元の速さで、2倍まで上げられます。

## 動きと注意点
- 変えた値がどこまで効くかは、設定の「影響を受けるクリーチャー」（*Affected Creatures*）で決まります。デフォルトでは、変えた後に出たクリーチャーだけです。もう出ている物にも効かせるなら「新規と既存のクリーチャー」（*New and Existing Creatures*）にします。
- 範囲を外れた値は収められます。体力は1〜10000、得点は0〜100、与えるダメージは0〜500、速さの倍率は0〜2です。
- `MatchingCreatureTypeEliminatedEvent`は、選んだ種類のクリーチャーが倒されると、倒した人を渡します。種類ごとに得点を変えるときに使えます。

## 宣言
```verse
# Used to customize one creature type at a time. Place multiple `creature_manager_device`s for each type of creature on your island.
# Changing properties will respect the `Affected Creatures` property of the
# device. If `Affected Creatures` is set to `New Pawns Only`, only new spawns will
# get the changed property values. If set to `New and Existing Pawns`, all creatures
# spawned from this device and new ones will have the new properties.
creature_manager_device<public> := class<concrete><final>(creative_device_base):
    # If set, the health value of the creature is overridden.
    # If an override is not specified, the default Health of the creature is used.
    # This value is clamped between 1 and 10000.
    var MaxHealth<public>:?int = external {}

    # If a value is given, the `Score` value of the creature is overridden.
    # If an override is not specified, the default `Score` of the creature is used.
    # This value is clamped between 0 and 100.
    var Score<public>:?int = external {}

    # If a value is given, the `DamageToPlayer` value of the creature is overridden.
    # If an override is not specified, the default `DamageToPlayer` of the creature is used.
    # This value is clamped between 0 and 500.
    var DamageToPlayer<public>:?float = external {}

    # If a value is given, the `DamageToEnvironment` value of the creature is overridden.
    # If an override is not specified, the default `DamageToEnvironment` of the creature is used.
    # This value is clamped between 0 and 500.
    var DamageToEnvironment<public>:?float = external {}

    # If a value is given, the `SpeedMultiplier` value is applied to the default speed of the creature.
    # If an override is not specified, the creature moves at its default speed.
    # This value is clamped between 0.0 and 2.0.
    var MovementSpeed<public>:?float = external {}

    # Determines if the selected Creature type can be knocked back by weapon impacts.
    var AllowWeaponKnockback<public>:logic = external {}

    # Signaled when a creature of the selected *Creature Type* is eliminated.
    # Sends the `agent` that eliminated the creature.
    MatchingCreatureTypeEliminatedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `MaxHealth` | `?int` | 体力の上書き（1〜10000）。`false`なら元の体力。 |
| `Score` | `?int` | 得点の上書き（0〜100）。`false`なら元の得点。 |
| `DamageToPlayer` | `?float` | プレイヤーへ与えるダメージの上書き（0〜500）。`false`なら元のまま。 |
| `DamageToEnvironment` | `?float` | 建物などへ与えるダメージの上書き（0〜500）。`false`なら元のまま。 |
| `MovementSpeed` | `?float` | 元の速さに掛ける倍率（0.0〜2.0）。`false`なら元の速さ。 |
| `AllowWeaponKnockback` | `logic` | 武器が当たったときにノックバックするか。 |
| `MatchingCreatureTypeEliminatedEvent` | `listenable(agent)` | 選んだ種類のクリーチャーを倒した人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
