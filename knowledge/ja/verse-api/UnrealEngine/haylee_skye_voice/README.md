# haylee_skye_voice

> 要約: おちゃめで中くらいの高さの、自然な声です。Fortnite側の専用で、自分の島のNPCには使えません（v44.10）。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/Conversations`

## 代わりに使える声
`haylee_skye_voice{}`と書くと、エラーV3593になります。近いのは`battle_gamer_mae_voice`で、おちゃめで中くらいの高さの、少し温かい声です。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/Conversations }

UseSimilarVoice(Persona:persona_component)<transacts><decides>:void =
    Persona.SetVoice[battle_gamer_mae_voice{}]
```

ほかの声は[voice_model](../voice_model/README.md)の表から選べます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4000}
# Whimsical, Med, Natural
haylee_skye_voice<public> := class<final><epic_internal>(voice_model):
```

## 関連
- [voice_model](../voice_model/README.md)
- [persona_component](../persona_component/README.md)
