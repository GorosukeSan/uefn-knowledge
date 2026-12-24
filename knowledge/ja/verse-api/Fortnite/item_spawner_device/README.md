# item_spawner_device

> 要約: 登録したアイテムをその場に出し、拾われたら時間をおいてまた出すデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
武器や回復をマップに置いて、早い者勝ちで拾わせたいときに使います。渡す相手が決まっているなら、[item_granter_device](../item_granter_device/README.md)です。

同じ品が一定の間隔で出るだけなら、詳細パネルの設定で足ります。Verseを使うのは、出す品や間隔を途中で変えたいときです。

## 使い方
次の例は、拾われるたびに次の品へ替えて、回を追うごとに出るまでの時間を延ばします。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

rotating_pickup_device := class(creative_device):

    @editable
    Spawner:item_spawner_device = item_spawner_device{}

    @editable
    FirstWaitSeconds:float = 5.0

    @editable
    AddedWaitSeconds:float = 5.0

    OnBegin<override>()<suspends>:void =
        # 復活はこのコードが受け持つ
        Spawner.SetEnableRespawnTimer(false)
        var WaitSeconds:float = FirstWaitSeconds
        loop:
            Spawner.ItemPickedUpEvent.Await()
            Sleep(WaitSeconds)
            Spawner.CycleToNextItem()
            Spawner.SpawnItem()
            set WaitSeconds += AddedWaitSeconds
```

自動の復活を`SetEnableRespawnTimer(false)`で切ってから、自分で`SpawnItem`を呼んでいます。いつ何を出すかを決める役を、コードの方だけに絞るためです。

拾われたことを知らせる`ItemPickedUpEvent`と、`Enable`・`Disable`は、親の[base_item_spawner_device](../base_item_spawner_device/README.md)にあります。

品を替えずに間隔だけ変えるなら、自動の復活をオンのままにして`SetTimeBetweenSpawns`を呼ぶ方が簡単です。

## 動きと注意点
- `SetTimeBetweenSpawns`が数えるのは、拾われてから次が出るまでの秒数です。*Respawn Item on Timer*がオフだと、設定しても使われません。
- 置いたままの設定では、復活がオンで10秒でした。負の数を渡すと0秒になりました（v44.00）。

## 宣言
```verse
# Used to configuration and spawn items that players can pick up and use.
item_spawner_device<public> := class<concrete><final>(base_item_spawner_device):
    # Cycles device to next configured item.
    CycleToNextItem<public>():void = external {}

    # Spawns the current item.
    SpawnItem<public>():void = external {}

    # Sets device *Respawn Item on Timer* option (see `SetTimeBetweenSpawns`)
    SetEnableRespawnTimer<public>((local:)Respawn:logic):void = external {}

    # Returns device *Respawn Item on Timer* option (see `SetTimeBetweenSpawns`)
    GetEnableRespawnTimer<public>()<transacts>:logic = external {}

    # Sets the *Time Between Spawns* (in seconds) after an item is collected before the next is spawned, if this device has *Respawn Item on Timer* enabled (see `SetEnableRespawnTimer`)
    SetTimeBetweenSpawns<public>(Time:float):void = external {}

    # Returns the *Time Between Spawns* (in seconds) after an item is collected before the next is spawned, if this device has *Respawn Item on Timer* enabled (see `SetEnableRespawnTimer`)
    GetTimeBetweenSpawns<public>()<transacts>:float = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `CycleToNextItem` | 次に登録した品へ切り替える。 |
| `SpawnItem` | 今の品を出す。 |
| `SetEnableRespawnTimer` | 拾われた後に自動でまた出すかを設定する。 |
| `GetEnableRespawnTimer` | 自動でまた出す設定かを返す。 |
| `SetTimeBetweenSpawns` | 拾われてから次が出るまでの秒数を設定する。 |
| `GetTimeBetweenSpawns` | 拾われてから次が出るまでの秒数を返す。 |
