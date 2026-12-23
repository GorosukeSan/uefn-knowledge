# play_animation_instance.IsPlaying

> 要約: 状態が再生中・ブレンドイン中・ブレンドアウト中のいずれかなら成功する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Animation/PlayAnimation`

## 宣言
```verse
# Helper function that succeeds if the state is Playing, BlendingIn, or BlendingOut.
IsPlaying<public>()<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/Assets }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Animation/PlayAnimation }
using { /UnrealEngine.com/Temporary/Diagnostics }

isplaying_example := class(creative_device):
    @editable
    Button:button_device = button_device{}

    @editable
    Animation:?animation_sequence = false

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Sequence := Animation?, Character := Agent.GetFortCharacter[], Controller := Character.GetPlayAnimationController[]):
            Instance := Controller.Play(Sequence)
            if (Instance.IsPlaying[]):
                Print("再生中")
            else:
                Print("再生していない")
```
