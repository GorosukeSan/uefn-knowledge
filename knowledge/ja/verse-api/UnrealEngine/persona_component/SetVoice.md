# persona_component.SetVoice

> 要約: ペルソナの声（`voice_model`）を設定する。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Conversations`

## 宣言
```verse
SetVoice<native><public>(NewVoice:voice_model)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `persona_component の Voice の既定 → SetVoice[elmira_voice{}]・SetVoice[terns_voice{}] → Voice の型を読み返す（シーンの外・中）` → `default=other offScene set=1 voice=elmira | inScene set=1 voice=terns`

## 例
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

ChooseVoice(Persona:persona_component)<transacts>:void =
    if (Persona.SetVoice[elmira_voice{}]):
        Print("voice set")
```
