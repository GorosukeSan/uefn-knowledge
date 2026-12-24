# Verse API リファレンス

> 要約: UEFN の Verse API（`/Fortnite.com`・`/UnrealEngine.com`・`/Verse.org`）の型と関数を引くためのページ集。何に使うか、宣言（digest）、UEFNで動かした結果と注意点をまとめている。
> 対象: UEFN v44.10

## 探し方
- 関数名・型名で検索する（例: `GetComponent`、`weak_map`、`TeleportTo`）。検索画面ではカテゴリ「verse-api」で絞れる。
- パッケージから順にたどる: [Fortnite](Fortnite/README.md)（`/Fortnite.com`）・[UnrealEngine](UnrealEngine/README.md)（`/UnrealEngine.com`）・[Verse](Verse/README.md)（`/Verse.org`）。
- 版を上げて変わった所は、[変更履歴](Changes.md)で版ごとに見る。
- ページの無い型や関数は、パッケージの一覧に名前だけ載せている。
- 「どう組むか」「なぜ動かないか」は、ノウハウのページ（[uefn](../uefn/01_VerseLanguage/_Index.md)）を先に読む。このリファレンスは、API 1 つの使い方と宣言を確かめる所。

## よく使う API
サンプルと解説の記事で使われる回数が多い物を、場面ごとに並べた。使いどころと選び方、呼ぶ順番、注意点を文章で説明している。

| 場面 | ページ |
|---|---|
| 物を組み立てる・探す・動かす | [entity](Verse/entity/README.md)・[component](Verse/component/README.md)・[transform](Verse/transform/README.md)・[vector3](Verse/vector3/README.md)・[rotation](Verse/rotation/README.md)・[mesh_component](Verse/mesh_component/README.md)・[keyframed_movement_component](Verse/keyframed_movement_component/README.md) |
| プレイヤーとキャラクター | [Characters](Fortnite/Characters/README.md)・[fort_character](Fortnite/fort_character/README.md)・[player](Verse/player/README.md)・[agent](Verse/agent/README.md)・[Playspaces](Fortnite/Playspaces/README.md)・[fort_playspace](Fortnite/fort_playspace/README.md)・[fort_round_manager](Fortnite/fort_round_manager/README.md)・[fort_team_collection](Fortnite/fort_team_collection/README.md) |
| 待つ・知らせる・止める | [event](Verse/event/README.md)・[scene_event](Verse/scene_event/README.md)・[listenable](Verse/listenable/README.md)・[awaitable](Verse/awaitable/README.md)・[cancelable](Verse/cancelable/README.md)・[task](Verse/task/README.md)・[timer](Verse/timer/README.md) |
| 操作と入力 | [interactable_component](Verse/interactable_component/README.md)・[basic_interactable_component](Verse/basic_interactable_component/README.md)・[input_action](Verse/input_action/README.md)・[player_input](Verse/player_input/README.md) |
| 画面 | [player_ui](UnrealEngine/player_ui/README.md)・[canvas](UnrealEngine/canvas/README.md)・[canvas_slot](UnrealEngine/canvas_slot/README.md)・[text_block](Fortnite/text_block/README.md)・[color_block](UnrealEngine/color_block/README.md)・[stack_box](UnrealEngine/stack_box/README.md)・[overlay](UnrealEngine/overlay/README.md) |
| デバイス | [creative_device](Fortnite/creative_device/README.md)・[button_device](Fortnite/button_device/README.md)・[trigger_device](Fortnite/trigger_device/README.md)・[hud_message_device](Fortnite/hud_message_device/README.md)・[item_granter_device](Fortnite/item_granter_device/README.md)・[timer_device](Fortnite/timer_device/README.md)・[teleporter_device](Fortnite/teleporter_device/README.md)・[barrier_device](Fortnite/barrier_device/README.md) |
| 設定・タグ・乱数 | [editable](Verse/editable/README.md)・[tag](Verse/tag/README.md)・[Random](Verse/Random/README.md) |

## ページの読み方
- **使いどころ・使い方**: 何をしたいときに使い、似た物とどう選び、どの順番で呼ぶか。よく使う型から順に、文章の説明に書き直している。
- **動きと注意点・実機での挙動**: UEFN で動かしたときの結果。`v44.00` などは、動かした版。新しい版で変わっていることがある。
- **宣言**: v44.10 の digest（Epic が公開している API の宣言）からそのまま取ったもの。コメントは Epic の説明（英語）。
- **性質（宣言から）**: 宣言の指定子（`<decides>`・`<transacts>`・`<suspends>` など）から分かること。どの文脈から呼べるか、失敗するか。
- 1〜2 文で説明が済む関数は、型のページの表にまとめている。関数だけのページがあるのは、それだけで読む内容がある物。
