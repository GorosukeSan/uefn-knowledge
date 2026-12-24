# ai_error

> 要約: AIの会話が失敗した理由を表すエラー。混雑・時間切れ・内容・長さの4種類に分かれる。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Conversations`

## 使いどころ
[ai_session.Prompt](../ai_session/README.md)の戻り値と、[persona_component](../persona_component/README.md)の`PromptFailureEvent`で受け取ります。

AIの答えは、いつも返ってくるとは限りません。失敗したときに会話が止まらないよう、決まったせりふを用意しておき、理由によってやり直すかどうかを決めます。理由を分けなくてよいなら、`GetSuccess[]`が失敗したときの処理だけで十分です。

## 使い方
失敗の値は、親の`ai_error`の型で届きます。どの種類かは、`ai_throttled_error[Error]`のようにキャストして調べます。

```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

npc_line := struct:
    Text:message

# 答えをもらう。混んでいるときと時間切れのときだけ、間をあけてやり直す
AskWithRetry(Session:ai_session, Question:message)<suspends>:?npc_line =
    var Tries:int = 0
    loop:
        Result := Session.Prompt(Question, npc_line)
        if (Line := Result.GetSuccess[]):
            return option{Line}
        set Tries += 1
        if (Tries >= 3):
            return false
        if (Error := Result.GetError[]):
            if (ai_throttled_error[Error]):
                Sleep(5.0)
            else if (ai_timeout_error[Error]):
                Sleep(1.0)
            else:
                # 内容や長さが原因なら、同じ文でやり直しても通らない
                return false
```
（型チェック済み・v44.10）

| 型 | 何が起きたか | どうするか |
| --- | --- | --- |
| `ai_throttled_error` | 呼びすぎなどで制限された | 時間をあけて呼び直す |
| `ai_timeout_error` | 時間内に答えが返らなかった | もう一度呼ぶか、決まったせりふで続ける |
| `ai_moderated_error` | 内容の確認で止められた | 聞き方を変えるか、決まったせりふで続ける |
| `ai_character_limit_error` | 文字数の制限に当たった | 渡す文を短くする |

`Message`には説明の文が入ります。デバッグ用に表示すると、理由を追いやすくなります。

## 動きと注意点
4種類のどれでもない`ai_error`が届くこともあり得ます。`else`の節を必ず書いておいてください。

答えの型に`string`を渡したときは、このエラーにはなりません。v43.12では、その場で実行時エラーになり、セッションのVerseがすべて止まりました。答えは`message`などを持つstructで受け取ります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
ai_error<native><public> := class<castable>:
    Message<native><public>:message

@available {MinUploadedAtFNVersion := 4000}
ai_timeout_error<native><public> := class(ai_error):

@available {MinUploadedAtFNVersion := 4000}
ai_throttled_error<native><public> := class(ai_error):

@available {MinUploadedAtFNVersion := 4000}
ai_moderated_error<native><public> := class(ai_error):

@available {MinUploadedAtFNVersion := 4000}
ai_character_limit_error<native><public> := class(ai_error):
```

## 関連
- [会話するNPC](../../../uefn/04_Gameplay_Platform/ConversationsAndPersonaNpc.md)
