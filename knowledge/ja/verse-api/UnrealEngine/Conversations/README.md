# Conversations（モジュール）

> 要約: AIのNPCと声で会話するためのモジュールです。NPCの性格や声と、プレイヤーがだれに話しかけるかを決めます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Conversations`

## 使い方
プレイヤーは、`SetConversationTarget`で決めた相手にだけ話しかけられます。次の例は、近づいた人の相手をこのNPCにして、離れたら外します。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

talk_member := class(has_voice_member_info):
    var CanBroadcast<override>:logic = true

talk_spot := class:
    Persona:persona_component
    Channel:voice_channel(talk_member)

    OnNear(Player:player):void =
        Player.SetConversationTarget(Persona, Channel)

    OnLeft(Player:player):void =
        Player.ClearConversationTarget()
```

渡すチャンネルには、プレイヤーとNPCの両方が入っていなければいけません。片方でも抜けていると、エラーは出ず、話しかけても返事がないだけになります。

## 動きと注意点
v41.30で実験的機能から外れ、使った島も公開できるようになりました（ブランドの島を除く）。NPCの返事は英語だけです。

チャンネルの作り方、必要なプロジェクト設定は[AIのNPCと会話](../../../uefn/04_Gameplay_Platform/ConversationsAndPersonaNpc.md)にまとめています。

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetConversationTarget`（拡張） | 話しかける相手を決める |
| `ClearConversationTarget`（拡張） | 相手を外す。いなくてもエラーにならない |
| `GetConversationTarget`（拡張） | 今の相手とチャンネルを返す。いなければ失敗する |
| `ai_description` | AIに見せる説明をフィールドに付ける属性 |

## 関連
- [persona_component](../persona_component/README.md)
- [ai_session](../ai_session/README.md)
- [voice_model](../voice_model/README.md)
