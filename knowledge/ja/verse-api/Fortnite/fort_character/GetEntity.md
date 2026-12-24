# fort_character.GetEntity

> 要約: キャラクターの体のentityを返します。走る速さやジャンプを変える、体に明かりや目印を付ける、といったScene Graphの機能はここから使います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Returns the entity associated with this `fort_character`. Use this when interacting with APIs that require an `entity` reference.
GetEntity<public>()<transacts><decides>:entity
```

## 使い方
体のentityには、走る・しゃがむ・ジャンプする・泳ぐなど、動きごとのcomponentが最初から付いています。取り出して値を変えたり、`Disable`で止めたりできます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 中にいる間はジャンプできない区画
no_jump_zone_device := class(creative_device):
    @editable
    Zone:volume_device = volume_device{}

    OnBegin<override>()<suspends>:void =
        Zone.AgentEntersEvent.Subscribe(OnEnter)
        Zone.AgentExitsEvent.Subscribe(OnExit)

    OnEnter(Agent:agent):void =
        if (Jump := GetJump[Agent]):
            Jump.Disable()

    OnExit(Agent:agent):void =
        if (Jump := GetJump[Agent]):
            Jump.Enable()

    # component は取っておかず、使うたびに今の体から取る
    GetJump(Agent:agent)<transacts><decides>:fort_jump_component =
        Agent.GetFortCharacter[].GetEntity[].GetComponent[fort_jump_component]
```

体、entity、componentのどれが取れなくても「何もしない」で同じなので、`GetJump`の1行につなげています。

## 取っておかない
復帰すると、`GetEntity[]`は別のentityを返します（v44.10）。前の体に付けたtag、子entity、componentは引き継がれません。変数に残した古いentityを触っても、今の体には届かないので、使うたびに取り直してください。

体に付けた飾りは、復帰のたびに付け直します。復帰しても残したい印は、体ではなく`player`のほうにtagで付けます。

## playerに付けても出ない
`player`もentityですが、体とは別の物で、体の親でもありません。`player`にcomponentや子entityを足しても、エラーも出ずに付かないままになります。目に見える物は、体のentityに付けてください（[人に物をくっつける](../../../uefn/02_SceneGraphDesign/PlayerEntity.md)）。

## 関連
- [fort_locomotion_component](../fort_locomotion_component/README.md)
- [fort_jump_component](../fort_jump_component/README.md)
- [移動componentの一覧](../../../uefn/04_Gameplay_Platform/CharacterMovementWorkarounds.md)
