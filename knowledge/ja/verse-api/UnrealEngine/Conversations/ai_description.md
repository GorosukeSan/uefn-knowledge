# Conversations.ai_description

> 要約: `Description` から `ai_description_attribute` を作るコンストラクタ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Conversations`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
ai_description<constructor><public>(Description:string)<computes>:ai_description_attribute = external {}
```

## 性質（宣言から）
- `<computes>`: 純粋な計算
- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）

## 例
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

door_args := struct:
    @ai_description("ドアを開けている秒数")
    Seconds:float
```
