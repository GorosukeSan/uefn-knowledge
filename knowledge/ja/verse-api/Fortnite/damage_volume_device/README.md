# damage_volume_device

> 要約: 範囲の中にいるプレイヤー・乗り物・クリーチャーへ、一定の間隔でダメージを与え続けるデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
溶岩、毒の沼、立入禁止の区域のように、いるだけで減っていく場所を作るときに使います。範囲とダメージ量は詳細パネルで決められるので、動きが変わらないならコードは要りません。

好きな形のメッシュを範囲に使いたい場合や、誰に与えるかをコードで決めたい場合は、自分で作る方が合います（[中にいる間、ダメージを受け続ける床](../../../uefn/06_Samples/DamageZone.md)）。

## 使い方
Verseが役に立つのは、強さや有効・無効を途中で変えるときです。次の例は、最初は安全で、時間がたつごとに強くなっていく毒の霧です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

poison_fog_device := class(creative_device):

    @editable
    Fog:damage_volume_device = damage_volume_device{}

    @editable
    SafeSeconds:float = 30.0

    @editable
    StepSeconds:float = 20.0

    # 段階ごとの 1 回分のダメージ
    @editable
    DamageSteps:[]int = array{5, 10, 20}

    OnBegin<override>()<suspends>:void =
        # 0 は指定できないので、安全な間は無効にする
        Fog.Disable()
        Sleep(SafeSeconds)
        Fog.Enable()
        for (Damage : DamageSteps):
            Fog.SetDamage(Damage)
            Sleep(StepSeconds)
```

安全な時間は、ダメージを0にするのではなく`Disable`で作っています。`SetDamage`に渡せるのは1〜500で、0を渡しても1に直されるためです。`Enable`と`Disable`は、親の[effect_volume_device](../effect_volume_device/README.md)の関数です。

## 動きと注意点
- `SetDamage`で決めるのは、合計ではなく、一定の間隔で与える1回分の量です。
- `SetDamage(0)`も負の数も、読み返すと1でした（v44.00）。計算で出した値を渡すときに、0のつもりで1ずつ減り続けないよう気を付けてください。
- 置いたままのダメージは10でした（v44.00）。
- 今の範囲に誰がいるかは、`GetAgentsInVolume()`と`IsInVolume[]`で調べられます。中へテレポートさせた人も、0.5秒後には中にいると判定されました（v44.00）。

## 宣言
```verse
# Used to specify an area volume which can damage `agent`s, vehicles, and creatures.
damage_volume_device<public> := class<concrete><final>(effect_volume_device):
    # Signaled when an `agent` enters the volume.
    # Sends the `agent` entering the volume.
    AgentEntersEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` exits the volume.
    # Sends the `agent` exiting the volume.
    AgentExitsEvent<public>:listenable(agent) = external {}

    # Signaled when a `creative_prop` enters the device volume.
    PropEnterEvent<public>:listenable(creative_prop) = external {}

    # Signaled when a `creative_prop` exits the device volume.
    PropExitEvent<public>:listenable(creative_prop) = external {}

    # Updates *Selected Class* to `Agent`'s class.
    UpdateSelectedClass<public>(Agent:agent):void = external {}

    # Updates *Selected Team* to `Agent`'s team.
    UpdateSelectedTeam<public>(Agent:agent):void = external {}

    # Sets the damage to be applied each tick within the volume. `Damage` is clamped between `1` and `500`.
    SetDamage<public>(Damage:int):void = external {}

    # Returns the damage to be applied each tick within the volume.
    GetDamage<public>()<transacts>:int = external {}

    # Is true when `Agent` is in the zone.
    IsInVolume<public>(Agent:agent)<transacts><decides>:void = external {}

    # Returns an array of agents that are currently occupying the volume.
    GetAgentsInVolume<public>()<reads>:[]agent = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `AgentEntersEvent` | `listenable(agent)` | `agent`が範囲に入ったときに届く。 |
| `AgentExitsEvent` | `listenable(agent)` | `agent`が範囲から出たときに届く。 |
| `PropEnterEvent` | `listenable(creative_prop)` | 小道具が範囲に入ったときに届く。 |
| `PropExitEvent` | `listenable(creative_prop)` | 小道具が範囲から出たときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `UpdateSelectedClass` | *Selected Class*を`Agent`のクラスに変える。 |
| `UpdateSelectedTeam` | *Selected Team*を`Agent`のチームに変える。 |
| `SetDamage` | 1回分のダメージを設定する（1〜500）。 |
| `GetDamage` | 1回分のダメージを返す。 |
| `IsInVolume` | `Agent`が中にいれば成功する。 |
| `GetAgentsInVolume` | 今、中にいる`agent`を配列で返す。 |

## 関連
- [ヘルスパイプライン](../../../uefn/04_Gameplay_Platform/HealthPipeline.md)
