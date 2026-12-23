# persona_component.SetPersonality

> 要約: persona の性格（AI への指示）を設定する。設定できなければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/UnrealEngine.com/Conversations`

## 宣言
```verse
SetPersonality<native><public>(NewPersonality:message)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetPersonality[文章] / [空]、Personality を Localize` → `set=ok empty=ok field=[]`
- 確認済み（v44.00 実機、SetPersonality の成否と Personality の読み返し）: `SetPersonality[文章] → Personality を Localize → SetPersonality[別の文章] → Localize → SetPersonality[空] → Localize` → `default=[] | set1=ok [A cheerful shopkeeper.] | set2=ok [A grumpy guard.] | empty=ok []`

## 例
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

Describe(Persona:persona_component)<transacts>:void =
    if (Persona.SetPersonality[PersonalityText]):
        Print("personality set")

PersonalityText<localizes>:message = "親切で、少し皮肉屋の門番"
```
