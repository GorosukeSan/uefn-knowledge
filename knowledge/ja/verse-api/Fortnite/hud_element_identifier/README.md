# hud_element_identifier

> 要約: 標準のHUDのうち、どの部分を出し入れするかを指す型。体力や地図など、部分ごとの39個の型がある。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI`

## 使いどころ
自作の画面を出すときや、映像を見せる場面で、標準の表示が邪魔になることがあります。隠したい部分の型を配列に入れて、[fort_hud_controller](../fort_hud_controller/README.md)の関数に渡してください。

このページの型は「どこを」を表すだけです。「だれに」と「出すか隠すか」は、渡す関数の方で決まります。1人だけなら`HideElementsForPlayer`、全員なら`HideElements`を選びます。

## 使い方
型の名前に`{}`を付けて、配列に並べます。

```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /Verse.org/Simulation }

# ボタンを押した人の画面から、地図と成績を隠す
clean_view_device<public> := class(creative_device):

    @editable
    HideButton:button_device = button_device{}

    Hidden:[]hud_element_identifier = array:
        creative_hud_identifier_minimap{}
        creative_hud_identifier_elimination_counter{}
        creative_hud_identifier_player_count{}

    OnBegin<override>()<suspends>:void =
        Subscription := HideButton.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            Subscription.Cancel()
            # 終わるときに、隠した分を戻す
            for (Player : GetPlayspace().GetPlayers()):
                GetPlayspace().GetHUDController().ResetElementsForPlayer(Player, Hidden)
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent]):
            GetPlayspace().GetHUDController().HideElementsForPlayer(Player, Hidden)
```
（型チェック済み・v44.10）

元に戻すときは、同じ配列を`ResetElementsForPlayer`に渡します。隠した機能が、自分が隠した分だけを戻す形にしておくと、ほかの機能とぶつかりません。

## 型の一覧
`creative_hud_identifier_`で始まる名前は、その部分を`…`と省いて書いています。

| 部分 | 型 |
| --- | --- |
| まとめて | `creative_hud_identifier_all`、`player_hud_identifier_all` |
| 体力とシールド | `…health`、`…health_numbers`、`…shields`、`…shield_numbers` |
| 持ち物 | `…player_inventory`、`…equipped_item` |
| 地図 | `…minimap`、`…map_prompts` |
| 建築と資材 | `…build_menu`、`…crafting_resources` |
| チームと成績 | `…team_info`、`…player_count`、`…elimination_counter` |
| ラウンドとストーム | `…round_info`、`…round_timer`、`…storm_timer`、`…storm_notifications` |
| 経験値 | `…experience_level`、`…experience_supercharged`、`…experience_ui` |
| 案内と知らせ | `…interaction_prompts`、`…pickup_stream`、`…hud_info` |
| 資源の数 | `hud_identifier_world_resource_wood`、`hud_identifier_world_resource_stone`、`hud_identifier_world_resource_metal`、`hud_identifier_world_resource_permanite`、`hud_identifier_world_resource_gold_currency`、`hud_identifier_world_resource_ingredient` |
| 音の可視化 | `hud_identifier_visual_sound_effect_weapons`、`hud_identifier_visual_sound_effect_loot`、`hud_identifier_visual_sound_effect_movement`、`hud_identifier_visual_sound_effect_vehicle`、`hud_identifier_visual_sound_effect_healing`、`hud_identifier_visual_sound_effect_all` |
| つづり違い | `…mimimap`、`…shileds` |

## 動きと注意点
`creative_hud_identifier_all`で全部隠すと、「押して開く」のようなインタラクトの案内まで消えます。`player_hud_identifier_all`にはホットバーも入っています。残したい部分がある場合は、隠す物を1つずつ並べてください。

`mimimap`と`shileds`は、つづりを間違えた名前が残っているものです。v43.00では、正しいつづりの`minimap`と`shields`だけで隠せました。

頭の上に出るプレイヤー名は、この一覧にありません。詳しい使い方は[Fortnite標準HUDの表示制御](../../../uefn/03_UI_Presentation/FortniteHUDControl.md)にまとめています。

## 宣言
```verse
# Used to identify a HUD element.
hud_element_identifier<native><public> := class<abstract><epic_internal>:
```

自分で新しい識別子を作ることはできません（`<epic_internal>`）。
