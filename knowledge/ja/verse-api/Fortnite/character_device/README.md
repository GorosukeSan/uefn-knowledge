# character_device

> 要約: キャラクターの姿をしたマネキンを1体置き、話しかけられたり、エモートをさせたりするデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
店番や道案内のように、動き回らない登場人物に使います。人の形の物を置くデバイスは、やりたいことで選びます。

| やりたいこと | 使うデバイス |
| --- | --- |
| 話しかけると反応する1体を置く | `character_device` |
| 選択肢のある会話をさせる | [conversation_device](../conversation_device/README.md) |
| 踊るホログラムを映す。プレイヤーの見た目も映せる | [dance_mannequin_device](../dance_mannequin_device/README.md) |
| 自分で作ったスケルタルメッシュを動かす | [animated_mesh_device](../animated_mesh_device/README.md) |
| 歩いたり戦ったりさせる | [npc_spawner_device](../npc_spawner_device/README.md) |

## 使い方
次の例は、初めて話しかけた人にだけアイテムを渡す案内人です。話しかけるたびにエモートで返します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

guide_character_device := class(creative_device):

    @editable
    Guide:character_device = character_device{}

    @editable
    StarterItem:item_granter_device = item_granter_device{}

    var HasReceived:[agent]logic = map{}

    OnBegin<override>()<suspends>:void =
        loop:
            Agent := Guide.InteractedWithEvent.Await()
            Guide.PlayEmote()
            if (not HasReceived[Agent], set HasReceived[Agent] = true):
                StarterItem.GrantItem(Agent)
```

デフォルトでは、話しかけられません。「インタラクトタイプ」（*Interact Type*）を「イベントのみ送信」（*Send Event Only*）に変えると、インタラクトできるようになり、`InteractedWithEvent`が届きます。表示する文字は「インタラクトテキスト」（*Interaction Text*）で決めます。

`PlayEmote`で流れるのは、設定の「エモートする」（*Emote*）で選んだエモートです。Verseから別のエモートに変えることはできないので、使い分けたいときは同じ見た目のデバイスを重ねて置き、`Show`と`Hide`で切り替えます。

## 宣言
```verse
# Used to configure a single interactive mannequin, that can visualize characters, clothing, and perform emotes.
character_device<public> := class<concrete>(creative_device_base):
    # Signaled when an `agent` interacts with this device.
    # Sends the `agent` that interacted with this device.
    InteractedWithEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Shows this device.
    Show<public>():void = external {}

    # Hides this device.
    Hide<public>():void = external {}

    # Plays an emote on the character created by this device.
    PlayEmote<public>():void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `InteractedWithEvent` | `listenable(agent)` | 話しかけた人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 有効にする。 |
| `Disable` | 無効にする。 |
| `Show` | マネキンを表示する。 |
| `Hide` | マネキンを隠す。 |
| `PlayEmote` | 設定で選んだエモートをさせる。 |
