# team_settings_and_inventory_device.RespawnAtPlayerSpawner

> 要約: 条件（チーム一致、優先度、敵との距離など）に最も合う `player_spawner_device` から `Player` をスポーンさせる。生存中のプレイヤーに対する挙動は *Should Respawn Alive Players* 設定に従う。`SpawnerGroup` でスポナーを指定するオーバーロードもある。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Spawn `Player` from the most appropriate `player_spawner_device` available (team match, highest priority, enemy proximity, etc).
# Uses the device's `Should Respawn Alive Players` setting to control behavior when called on an alive player.
# If no valid spawner is found, the player will respawn from skydive.
RespawnAtPlayerSpawner<public>(Player:player):void = external {}

# Spawn `Player` from the most appropriate `player_spawner_device`, selected from the provided `SpawnerGroup` array.
# Uses the device's `Should Respawn Alive Players` setting to control behavior when called on an alive player.
# If no valid spawner is found, the player will respawn from skydive.
RespawnAtPlayerSpawner<public>(Player:player, SpawnerGroup:[]player_spawner_device):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 注意点
- 有効なスポナーが見つからない場合は、スカイダイブでリスポーンする。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

respawnatplayerspawner_example := class(creative_device):
    @editable
    Device:team_settings_and_inventory_device = team_settings_and_inventory_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 条件に合うスポナーから押した人をリスポーンさせる。
        if (Player := player[Agent]):
            Device.RespawnAtPlayerSpawner(Player)
```
