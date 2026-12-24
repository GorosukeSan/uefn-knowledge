# voice_model

> 要約: AIのNPCがしゃべるときの声です。用意された声の中から1つ選んで、`persona_component`に渡します。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Conversations`

## 使い方
次の例は、店番のNPCを落ち着いた語り手の声にします。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/Simulation }

UseShopkeeperVoice(Persona:persona_component):void =
    if (Persona.SetVoice[moxie_voice{}]):
        Print("声を変えた")
```

`SetVoice[]`は失敗することがあるので、`if`の条件で呼びます。

## 選べる声
| 声 | 感じ | 高さ | 質感 |
| --- | --- | --- | --- |
| `terns_voice` | 語り手 | 低い | 温かい |
| `moxie_voice` | 語り手 | 中くらい | 温かい |
| `elmira_voice`、`guild_voice` | 上品 | 中くらい | 温かい |
| `nezumi_voice` | 華やか | 低い | 自然 |
| `magnus_voice` | 華やか | 中くらい | 自然 |
| `helsie_midnight_voice` | 華やか | 抑揚が大きい | 温かい |
| `aura_voice` | たくましい | 低い | 自然 |
| `halley_voice` | たくましい | 中くらい | 自然 |
| `brute_gunner_voice` | 映画風 | 中くらい | 自然 |
| `clover_swift_voice` | 映画風 | 中くらい | 温かい |
| `field_commander_voice` | コミカル | 中くらい | 自然 |
| `orin_voice`、`chase_voice` | コミカル | 高い | 自然 |
| `battle_gamer_mae_voice` | おちゃめ | 中くらい | 温かい |
| `munitions_master_voice`、`lexa_hexbringer_voice`、`sunspot_voice` | おちゃめ | 高い | 温かい |

`revolt_voice`も使えますが、声の感じの説明は付いていません（v44.10）。

## 動きと注意点
- `peely_voice`や`fishstick_voice`などは、自分のコードから作れません。書くとエラーV3593になるので、上の表から近い声を選びます。
- NPCの声を1つに決めておくだけなら、キャラクター定義のPersonaモディファイアの*Voice Model*で選べます。自分の`component`の`@editable`で選びたいときは、選択肢の列挙型を用意して、`case`で声に対応させます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# The persona voice used when converting text-to-voice
voice_model<native><public> := class<abstract><epic_internal>:
```

## 関連
- [persona_component](../persona_component/README.md)
- [AI の NPC と会話](../../../uefn/04_Gameplay_Platform/ConversationsAndPersonaNpc.md)
