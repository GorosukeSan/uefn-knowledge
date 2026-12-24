# fort_player_character

> 要約: プレイヤーキャラクターをカスタマイズするためのentityのプレハブ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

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

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `IconComponent` | `IconComponent<native><public>:icon_component = external {}` | 開発者向けのUIで、このキャラクターを表すアイコンを提供する。 |
| `DescriptionComponent` | `DescriptionComponent<native><public>:description_component = external {}` | 開発者向けのUIで、このキャラクターを表す名前と説明を提供する。 |
| `PossessableComponent` | `PossessableComponent<native><public>:possessable_component = external {}` | このキャラクターをpossess（乗り移り）して操作できるようにする。 |
| `LocomotionComponent` | `LocomotionComponent<native><public>:fort_locomotion_component = external {}` | キャラクターの基本的な移動。地上の移動と落下を含む。 |
| `SwimComponent` | `SwimComponent<native><public>:fort_swim_component = external {}` | キャラクターが水面を移動できるようにする。 |
| `JumpComponent` | `JumpComponent<native><public>:fort_jump_component = external {}` | 垂直方向に跳び上がれるようにする。 |
| `SprintComponent` | `SprintComponent<native><public>:fort_sprint_component = external {}` | Sprintを使えるようにする。エネルギーを消費して移動速度を上げる。 |
| `StrafeComponent` | `StrafeComponent<native><public>:fort_strafe_component = external {}` | 持ち主のカメラの向き、ロック中は対象の方を向く。外すと移動方向を向くようになる。 |
| `CrouchComponent` | `CrouchComponent<native><public>:fort_crouch_component = external {}` | 移動速度と当たり判定を小さくしたしゃがみ姿勢を使えるようにする。 |
| `SlideComponent` | `SlideComponent<native><public>:fort_slide_component = external {}` | 走りから勢いを保ったままスライディングできるようにする。 |
| `BoostedJumpComponent` | `BoostedJumpComponent<native><public>:fort_boosted_jump_component = external {}` | スプリント中に足場の端から跳ぶと、垂直と水平の両方に強く打ち出されるようにする。 |
| `HurdleComponent` | `HurdleComponent<native><public>:fort_hurdle_component = external {}` | 前進の速さを落とさずに、低い障害物を越えられるようにする。 |
| `MantleComponent` | `MantleComponent<native><public>:fort_mantle_component = external {}` | hurdleで越えられる高さを超える足場へ登れるようにする。 |
| `GlideComponent` | `GlideComponent<native><public>:fort_glide_component = external {}` | 開けるグライダーを使えるようにする。向きを操作でき、速度を抑えて降下する。 |
| `SkydiveComponent` | `SkydiveComponent<native><public>:fort_skydive_component = external {}` | 制御しながら自由落下できるようにする。 |
| `DownButNotOutComponent` | `DownButNotOutComponent<native><public>:fort_down_but_not_out_component = external {}` | 撃破される代わりにダウン状態になるようにする。低速で這って移動でき、味方が蘇生できる猶予がある。 |
| `CosmeticLoadoutComponent` | `CosmeticLoadoutComponent<native><public>:(/UnrealEngine.com:)Characters.Cosmetics.cosmetic_loadout_component = external {}` | キャラクターに適用するコスメティックを、カテゴリーごとに1つずつ持つ。コスメティックが無ければ、キャラクターはプレイヤー自身の見た目のままになる。 |
