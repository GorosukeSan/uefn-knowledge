# fort_player_character

> 要約: プレイヤーのキャラクターを作り変えるときの、元になるプレハブです。移動やジャンプ、見た目のcomponentがひととおり付いています。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使い方
「この島では全員の足が速い」「しゃがみは無し」のような、島全体のルールをエディタだけで決められます。

1. コンテンツブラウザで、`fort_player_character`を元にしたエンティティのプレハブを作る
2. 付いているcomponentの値を変える。使わせたくない動きは、そのcomponentを外す
3. プロジェクト設定のCharacter Template Classで、作ったプレハブを選ぶ

ゲームの途中で変えたいときは、Verseから同じcomponentを取り出して値を変えます。次の例は、しゃがみを一時的に禁止します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }

ForbidCrouchFor(Agent:agent, Seconds:float)<suspends>:void =
    if (Crouch := Agent.GetFortCharacter[].GetEntity[].GetComponent[fort_crouch_component]):
        Crouch.Disable()
        defer:
            Crouch.Enable()
        Sleep(Seconds)
```

## 動きと注意点
選んだプレハブが使われるのは、プレイヤーがスポーンするときとリスポーンするときです。リスポーンするとキャラクターの`entity`も新しくなるので、Verseで変えた値を続けたいなら設定し直します。

どの動きがどのcomponentに当たるかは、[fort_locomotion_component](../fort_locomotion_component/README.md)の表にまとめています。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# The entity prefab to customize a player character
fort_player_character<native><public> := class<concrete>(entity):
    # Provides the icon representing this character in developer-facing UI.
    IconComponent<native><public>:icon_component = external {}

    # Provides the name and descriptions representing this character in developer-facing UI.
    DescriptionComponent<native><public>:description_component = external {}

    # Enables possession and control of this character.
    PossessableComponent<native><public>:possessable_component = external {}

    # Core locomotion for the character, which includes ground movement and falling.
    LocomotionComponent<native><public>:fort_locomotion_component = external {}

    # Grants the character the ability to traverse water at the surface.
    SwimComponent<native><public>:fort_swim_component = external {}

    # Grants a vertical launch.
    JumpComponent<native><public>:fort_jump_component = external {}

    # Grants Sprint: a raised movement speed sustained by energy.
    SprintComponent<native><public>:fort_sprint_component = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Faces the owner's camera direction, or a target when locked. Remove to face the movement direction.
    StrafeComponent<native><public>:fort_strafe_component = external {}

    # Grants a crouched stance with a reduced movement speed and collision profile.
    CrouchComponent<native><public>:fort_crouch_component = external {}

    # Grants a momentum-preserving slide out of a run.
    SlideComponent<native><public>:fort_slide_component = external {}

    # Grants an amplified vertical and horizontal launch when jumping from a ledge while sprinting.
    BoostedJumpComponent<native><public>:fort_boosted_jump_component = external {}

    # Grants traversal over low obstacles without loss of forward speed.
    HurdleComponent<native><public>:fort_hurdle_component = external {}

    # Grants traversal onto ledges above hurdle height.
    MantleComponent<native><public>:fort_mantle_component = external {}

    # Grants a deployable glider providing steerable, speed-limited descent.
    GlideComponent<native><public>:fort_glide_component = external {}

    # Grants controlled free-fall.
    SkydiveComponent<native><public>:fort_skydive_component = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Grants a downed state in place of elimination, providing reduced-speed crawling and a revive window for teammates.
    DownButNotOutComponent<native><public>:fort_down_but_not_out_component = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Holds the cosmetics applied to the character, one per cosmetic category. Without a cosmetic, the character keeps the player's own look.
    CosmeticLoadoutComponent<native><public>:(/UnrealEngine.com:)Characters.Cosmetics.cosmetic_loadout_component = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `PossessableComponent` | `possessable_component` | プレイヤーが操作できるようにする |
| `LocomotionComponent` | `fort_locomotion_component` | 歩く・走る・落ちる |
| `SwimComponent` | `fort_swim_component` | 水面を泳ぐ |
| `JumpComponent` | `fort_jump_component` | ジャンプ |
| `SprintComponent` | `fort_sprint_component` | エネルギーを使うダッシュ |
| `StrafeComponent` | `fort_strafe_component` | カメラの向き、または狙った相手を向き続ける。外すと進む方向を向く |
| `CrouchComponent` | `fort_crouch_component` | しゃがみ |
| `SlideComponent` | `fort_slide_component` | 走りからのスライディング |
| `BoostedJumpComponent` | `fort_boosted_jump_component` | ダッシュ中に崖の端で跳ぶ大ジャンプ |
| `HurdleComponent` | `fort_hurdle_component` | 低い障害物を走り抜けて越える |
| `MantleComponent` | `fort_mantle_component` | 高い段差によじ登る |
| `GlideComponent` | `fort_glide_component` | グライダー |
| `SkydiveComponent` | `fort_skydive_component` | スカイダイビング |
| `DownButNotOutComponent` | `fort_down_but_not_out_component` | 撃破の代わりにダウンし、仲間が蘇生できる |
| `CosmeticLoadoutComponent` | `cosmetic_loadout_component` | 着せる見た目。空なら本人の見た目のまま |

## 関連
- [fort_character](../../Fortnite/fort_character/README.md)
- [自作の見た目をプレイヤーに着せる](../../../uefn/03_UI_Presentation/CustomOutfitCosmetics.md)
