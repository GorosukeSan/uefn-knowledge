# color_changing_tiles_device

> 要約: プレイヤーが触れると色が変わるタイルです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
床を塗り合う陣取りや、すべての色をそろえるパズルに使います。色を変えた人は`ActivatedEvent`で届きますが、今何色かを調べる関数はありません。塗った結果を判定するなら、誰が最後に色を変えたかをVerseの側で覚えておきます。

## 使い方
次の例は、並べたタイルを塗り合い、ボタンで結果を締めて、一番多く持っている人のチームの色ですべてを染めます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# タイル 1 枚と、最後に塗った人
tile_owner := class:
    Tile:color_changing_tiles_device
    var MaybeOwner:?agent = false

    OnPainted(Agent:agent):void =
        set MaybeOwner = option{Agent}

paint_contest_device := class(creative_device):

    @editable
    Tiles:[]color_changing_tiles_device = array{}

    @editable
    FinishButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Owners := for (Tile : Tiles):
            tile_owner{Tile := Tile}
        Subscriptions := for (Owner : Owners):
            Owner.Tile.ActivatedEvent.Subscribe(Owner.OnPainted)
        FinishButton.InteractedWithEvent.Await()
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        MaybeWinner := FindWinner(Owners)
        if (Winner := MaybeWinner?):
            for (Tile : Tiles):
                Tile.SetTeam(Winner)

    FindWinner(Owners:[]tile_owner):?agent =
        var Counts:[agent]int = map{}
        var Best:?agent = false
        var BestCount:int = 0
        for (Owner : Owners, Agent := Owner.MaybeOwner?):
            Count := (Counts[Agent] or 0) + 1
            if (set Counts[Agent] = Count) {}
            if (Count > BestCount):
                set BestCount = Count
                set Best = option{Agent}
        Best
```

1枚ずつ`tile_owner`を作っているのは、`ActivatedEvent`が渡すのは人だけで、どのタイルかが分からないためです。持ち主をタイルごとに上書きしていくので、塗り返された分は自然に前の人から減ります。

`SetTeam`は、渡した人のチームの色にする関数です。`Reset`を呼ぶと、設定で決めた最初の状態に戻ります。

## 宣言
```verse
# Used to create a tile that changes colors when `agent`s interact with it.
color_changing_tiles_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when this device changes color.
    # Sends the `agent` that interacted with this device.
    ActivatedEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Shows this device in the world.
    Show<public>():void = external {}

    # Hides this device from the world.
    Hide<public>():void = external {}

    # Resets this device to its initial settings.
    (/Fortnite.com/Devices/color_changing_tiles_device:)Reset<public>():void = external {}

    # Sets the color of the tile to `Agent`'s team color.
    (/Fortnite.com/Devices/color_changing_tiles_device:)SetTeam<public>(Agent:agent):void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `ActivatedEvent` | `listenable(agent)` | 色が変わったときに届く。触れた人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | このデバイスを有効にする。 |
| `Disable` | このデバイスを無効にする。 |
| `Show` | このデバイスをワールドに表示する。 |
| `Hide` | このデバイスをワールドから隠す。 |
| `Reset` | 設定で決めた最初の状態に戻す。 |
| `SetTeam` | タイルを、渡した人のチームの色にする。 |
