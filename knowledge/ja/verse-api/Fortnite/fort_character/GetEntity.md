# fort_character.GetEntity

> 要約: キャラクターの entity を返す（Scene Graph の API に渡す用）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Returns the entity associated with this `fort_character`. Use this when interacting with APIs that require an `entity` reference.
GetEntity<public>()<transacts><decides>:entity
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v43.12 実機）: `キャラクターの entity の component 数・親・子` → `ok comps=7 parentIsSim=true children=0`
- 片側だけ確認（v44.00 実機）: `キャラクターの entity にどの移動 component があるか（GetComponent で 1 つずつ）` → `locomotion=y sprint=y crouch=y jump=y skydive=y glide=y swim=y slide=y mantle=y hurdle=y boosted_jump=y down_but_not_out=y strafe=y`
- 片側だけ確認（v44.00 実機）: `キャラクターの entity の子孫（数・ローカル位置・component）と player の子孫の数` → `charIsPlayer=f charParentIsPlayer=f charKinds=[other,transform,other,other,other,other,other,other,other,other,other,other,other,other,other,other,other,other,other,other] charDescendants=0 offsets: playerDescendants=16`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

# キャラクターの entity を返す（Scene Graph の API に渡す用）。
getentity_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            if (Result := Character.GetEntity[]):
                Print("GetEntity で値が取れた")
            else:
                Print("GetEntity が失敗した")
```
