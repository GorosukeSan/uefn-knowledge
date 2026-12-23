# player_spawner_device.SpawnPlayer

> 要約: `Player`をこのデバイスからスポーンさせる。生存中のプレイヤーに対する挙動は`ShouldRespawnAlivePlayers`の設定で決まる。このデバイスがそのプレイヤーに有効なスポーン地点でない場合は、有効なスポーンデバイス、なければスカイダイブからリスポーンする。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Spawn `Player` from this device.
# Uses the device's `ShouldRespawnAlivePlayers` setting to control behavior when called on an alive player.
# If the device is not a valid spawn for that player, they will respawn from a valid spawn device, or from skydive if none are found.
SpawnPlayer<public>(Player:player):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `プレイヤーの位置 → SpawnPlayer(P) → 1 秒 → 位置と装置との距離 → Disable → Enable` → `before dist=102.987723 after dist=116.122606 sameChar=1`
- 片側だけ確認（v44.00 実機）: 生きているプレイヤーに SpawnPlayer(P) しても、パッドからの距離は 103 から 116 に変わっただけで、パッドへは移らなかった（fort_character も同じ）

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

spawnplayer_example := class(creative_device):
    @editable
    Device:player_spawner_device = player_spawner_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人をこのスポナーから出現させる。
        if (Player := player[Agent]):
            Device.SpawnPlayer(Player)
```
