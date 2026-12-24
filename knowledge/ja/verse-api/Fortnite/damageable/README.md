# damageable

> 要約: ダメージを受けられる物に共通のインターフェースです。`fort_character`のほか、`objective_device`なども持っています。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Game`

## 使いどころ
罠、自作の武器、時間切れの罰などで体力を減らすときに使います。`Character.Damage(20.0)`と書くだけで済みます。倒した人に点を入れたい場合は、量だけでなく[damage_args](../damage_args/README.md)で「誰が」も渡します。

## 使い方
乗っている間、1秒ごとにダメージを受ける床です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

lava_floor_device := class(creative_device):

    @editable
    Lava:volume_device = volume_device{}

    @editable
    DamagePerSecond:float = 10.0

    OnBegin<override>()<suspends>:void =
        loop:
            Sleep(1.0)
            for:
                Agent : Lava.GetAgentsInVolume()
                Character := Agent.GetFortCharacter[]
            do:
                Character.Damage(DamagePerSecond)
```

## 動きと注意点
シールドがあると、シールドから先に減ります。体力150・シールド40で`Damage(60.0)`とすると、体力130・シールド0になりました（v44.00）。

`DamagedEvent`で届く量は、体力が減った分だけです。シールドだけで受け切ったときは届かないので、当たったこと自体を知りたいなら、[shieldable](../shieldable/README.md)の`DamagedShieldEvent`も一緒に待ちます。

出てきた直後や復帰した直後は、約5秒の間`Damage`で体力が減らないことがありました。その間も`DamagedEvent`は量0で届くので、量が0より大きいかを確かめます（v44.10）。負の数を渡しても回復にはならず、何も起きません。

自作のクラスにはこのインターフェースを付けられません（`<epic_internal>`）。壊せる物を自分で作るときは、entityに[health_component](../../UnrealEngine/health_component/README.md)を付けます。

## 宣言
```verse
# Implemented by Fortnite objects that can be damaged.
damageable<native><public> := interface<epic_internal>:
    # Damage the `damageable` object anonymously by `Amount`. Setting `Amount` to less than 0 will cause no damage.
    # Use `Damage(:damage_args):void` when damage is being applied from a known instigator and source.
    Damage<public>(Amount:float):void

    # Damage the `damageable` object by `Args.Amount`. Setting `Amount` to less than 0 will cause no damage.
    Damage<public>(Args:damage_args):void

    # Signaled when damage is applied to the `damageable` object.
    DamagedEvent<public>():listenable(damage_result)
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Damage` | ダメージを与えます。`float`だけ渡すと匿名、[damage_args](../damage_args/README.md)を渡すと誰が何で与えたかが残ります。 |
| `DamagedEvent` | 体力が減ると[damage_result](../damage_result/README.md)が届きます。 |

## 関連
- [healable](../healable/README.md)
- [体力の扱い](../../../uefn/04_Gameplay_Platform/HealthPipeline.md)
