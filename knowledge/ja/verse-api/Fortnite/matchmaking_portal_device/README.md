# matchmaking_portal_device

> 要約: プレイヤーを別の島へ送るポータルです。Verseでできるのは、有効と無効の切り替えだけです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
ロビーの島から遊ぶ島へ案内する、シリーズの次の島へ進んでもらう、といった場面に使います。同じ島の中を移動させるなら[teleporter_device](../teleporter_device/README.md)です。

## 使い方
次の例は、最後のボスを倒すまで閉じておき、倒したら次の島への入口を開きます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

next_island_gate_device := class(creative_device):

    @editable
    Boss:overlord_spire_device = overlord_spire_device{}

    @editable
    Portal:matchmaking_portal_device = matchmaking_portal_device{}

    OnBegin<override>()<suspends>:void =
        Portal.Disable()
        Boss.DestroyEvent.Await()
        Portal.Enable()
```

例が待つのは、ボスが壊れたことだけです。ボスを出現させる方は、[overlord_spire_device](../overlord_spire_device/README.md)の例のように別に書きます。

行き先は、設定の「島のコード」（*Island Code*）に島のコードを入れて決めます。Verseから行き先を変えることはできないので、行き先を選ばせたい場合は、行き先の数だけポータルを置き、使う物だけを`Enable`にします。

誰が入ったかを知らせるイベントはありません。

## 宣言
```verse
# Used to take players to different islands and to link experiences together.
matchmaking_portal_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 入れるようにする。 |
| `Disable` | 入れないようにする。 |
