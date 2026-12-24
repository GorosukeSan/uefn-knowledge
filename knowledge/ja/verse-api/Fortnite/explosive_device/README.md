# explosive_device

> 要約: 壊されるか、コードから起爆すると爆発し、まわりにダメージを与えるデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
撃つと吹き飛ぶドラム缶や、時間が来たら爆発する爆弾に使います。爆発の見た目が要らず、範囲内に続けてダメージを与えたいなら[damage_volume_device](../damage_volume_device/README.md)です。

## 使い方
起爆ボタンを押すと3秒後に爆発し、10秒たつと元に戻って、また使えるようになります。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

timed_bomb_device := class(creative_device):

    @editable
    Detonator:button_device = button_device{}

    @editable
    Bomb:explosive_device = explosive_device{}

    @editable
    FuseSeconds:float = 3.0

    @editable
    RestoreSeconds:float = 10.0

    OnBegin<override>()<suspends>:void =
        loop:
            Agent := Detonator.InteractedWithEvent.Await()
            Sleep(FuseSeconds)
            Bomb.Explode(Agent)
            Sleep(RestoreSeconds)
            # Reset しないと次は爆発しない
            Bomb.Reset()
```

爆弾は体力が1で、撃たれるとそこで爆発します（デフォルト）。ボタンだけで爆発させるなら、詳細パネルの「ダメージの許可」（*Can be Damaged*）をオフにしておきます。

`Explode`には、爆発させた人を必ず渡します。この人が`ExplodedEvent`で届くので、「誰が爆発させたか」で得点を付けられます。

使い回すなら`Reset`が要ります。v44.00では、一度爆発した後に`Reset`せずに`Explode`を呼んでも、2回目は起きませんでした。`Reset`の後は、また爆発しました。

待っている間に何度も押されても、起爆は重なりません。例のように`Await`のループで書くと、次の操作を待ち始めるのは、元に戻した後になります。

## 宣言
```verse
# Hazard which deals damage in a radius around it when destroyed or triggered.
explosive_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device explodes.
    # Sends the `agent` that caused the explosion.
    ExplodedEvent<public>:listenable(agent) = external {}

    # Shows this device in the world.
    Show<public>():void = external {}

    # Hides this device from the world.
    Hide<public>():void = external {}

    # Resets this device.
    (/Fortnite.com/Devices/explosive_device:)Reset<public>():void = external {}

    # Triggers this device to explode. Passes `Agent` as the instigator of the resulting `ExplodedEvent`.
    Explode<public>(Agent:agent):void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ExplodedEvent` | `listenable(agent)` | 爆発したときに届く。爆発させた人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Show` | 見えるようにする。 |
| `Hide` | 見えなくする。 |
| `Reset` | 爆発する前の状態に戻し、また爆発できるようにする。 |
| `Explode` | 爆発させる。渡した人が爆発させたことになる。 |
