# ai_description_attribute

> 要約: AIに埋めてもらう構造体のフィールドに、説明を付けるための属性です。コードでは`@ai_description("…")`と書きます。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Conversations`

## 使い方
[ai_session](../ai_session/README.md)の`Prompt`に渡す構造体で使います。名前だけでは伝わらない条件を書いておきます。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/Simulation }

quest_offer := struct:
    @ai_description("5語以内の、依頼の題名")
    Title:message

    @ai_description("1から5。数が大きいほど難しい")
    Difficulty:int
```

## 動きと注意点
付けられるのはフィールドです。構造体そのものに付けると、エラーV3596になります。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
@attribscope_data
@customattribhandler
ai_description_attribute<public> := class<computes><internal>(attribute):
    Description<public>:string
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Description` | `string` | AIに見せる説明 |

## 関連
- [ai_session](../ai_session/README.md)
