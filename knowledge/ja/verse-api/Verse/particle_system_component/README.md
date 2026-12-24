# particle_system_component

> 要約: `entity`の位置に、煙や火花などのパーティクルを出します。プロジェクトに入れたNiagaraのアセットごとに、これを継承した`component`が作られ、それを付けて使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
コードからは、種類を問わず`GetComponent[particle_system_component]`で取り出して、`Play()`と`Stop()`を呼べます。色や大きさなど、アセット側で公開した値を変えたいときだけ、アセットの名前の型で取り出します。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# interactable_component とパーティクルの付いた entity に付ける
confetti_component<public> := class<final_super>(component):
    @editable
    PlaySeconds:float = 2.0

    OnSimulate<override>()<suspends>:void =
        if:
            Interactable := Entity.GetComponent[interactable_component]
            Particles := Entity.GetComponent[particle_system_component]
        then:
            loop:
                Interactable.SucceededEvent.Await()
                Particles.Play()
                Sleep(PlaySeconds)
                Particles.Stop()
```

出しっぱなしの煙やたき火なら、コードは要りません。`AutoPlay`を`true`にしておくと、シーンに入ったときに始まります。

## 動きと注意点
**コードから`Play()`する物は、`AutoPlay`を切っておきます。** 点けたままだと、シーンに入ったときと`Enable()`したときにも再生されるので、1回だけの爆発が2回出ることがあります。

1つのNiagaraで同じ形をいくつも並べた物では、`Stop()`だけだと、出ている1つが残ることがありました。確実に消すなら、`Stop()`に続けて`Disable()`し、次に出すときは`Enable()`してから`Play()`します。

再生中かどうかを調べる関数はありません（v44.10）。必要なら、`Play()`した側で変数に残します。`IsEnabled[]`で分かるのは有効かどうかだけです。

`Enabled`と`AutoPlay`は、コードからは読むだけです。有効と無効は`Enable()`と`Disable()`で切り替えます。

キャラクターの`entity`に付けて動かすと、ほかの人の画面でカクつく不具合が知られています。人に付いていくエフェクトには、Visual Effect Powerupの仕掛けを使います（[エフェクトを付ける決まり](../../../uefn/03_UI_Presentation/NiagaraAndCharacterVFX.md)）。

## 宣言
```verse
# Used to spawn a `particle_system` at the location of this entity. The `particle_system` will simulate while the `particle_system_component` is in the scene.
# 
# Dependencies:
# * `transform_component` on the entity positions the `particle_system`.
particle_system_component<native><public> := class<final_super><epic_internal>(component, enableable):
    # Enables the simulation and rendering of this `particle_system`.
    Enable<override><native>():void

    # Disables the simulation and rendering of this `particle_system`.
    Disable<override><native>():void

    # Succeeds if the component is enabled, fails if it’s disabled.
    IsEnabled<override><native>()<transacts><decides>:void

    @editable
    # Controls if the `particle_system_component` should start enabled.
    var<private> Enabled<native><public>:logic = external {}

    Play<native><public>()<predicts>:void

    Stop<native><public>()<predicts>:void

    @editable
    # Controls if the `particle_system_component` should play the simulation automatically when added to the scene, or when enabled from a disabled state.
    var<private> AutoPlay<native><public>:logic = external {}
```

## フィールド
| フィールド | 説明 |
| --- | --- |
| `Enabled` `@editable` | 有効かどうか。コードからは読むだけです |
| `AutoPlay` `@editable` | シーンに入ったときと有効にしたときに、自動で再生するか。コードからは読むだけです |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 動きと表示を有効にします |
| `Disable` | 動きと表示を止めます |
| `IsEnabled` | 有効なら成功します |
| `Play` | 再生します |
| `Stop` | 再生を止めます |
