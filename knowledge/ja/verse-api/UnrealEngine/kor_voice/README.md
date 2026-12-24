# kor_voice

> 要約: 低くて温かい、語り手の声です。Fortnite側の専用で、自分の島のNPCには使えません（v44.10）。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Conversations`

## 代わりに使える声
`kor_voice{}`と書くと、エラーV3593になります。近いのは`terns_voice`で、同じ感じの声です。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Conversations }

UseSimilarVoice(Persona:persona_component)<transacts><decides>:void =
    Persona.SetVoice[terns_voice{}]
```

ほかの声は[voice_model](../voice_model/README.md)の表から選べます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Narrator, Low, Warm
kor_voice<public> := class<final><epic_internal>(voice_model):
```

## 関連
- [voice_model](../voice_model/README.md)
- [persona_component](../persona_component/README.md)
