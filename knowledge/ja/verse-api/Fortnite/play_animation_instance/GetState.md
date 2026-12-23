# play_animation_instance.GetState

> 要約: アニメーション再生の状態`play_animation_state`を返す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Animation/PlayAnimation`

## 宣言
```verse
# Returns the state of the animation playback.
GetState<native><public>()<transacts>:play_animation_state
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/Assets }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Animation/PlayAnimation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getstate_example := class(creative_device):
    @editable
    Button:button_device = button_device{}

    @editable
    Animation:?animation_sequence = false

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Sequence := Animation?, Character := Agent.GetFortCharacter[], Controller := Character.GetPlayAnimationController[]):
            Instance := Controller.Play(Sequence)
            case (Instance.GetState()):
                play_animation_state.Playing => Print("再生中")
                _ => Print("再生中以外")
```
