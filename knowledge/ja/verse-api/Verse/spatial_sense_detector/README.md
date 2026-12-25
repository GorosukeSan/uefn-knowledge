# spatial_sense_detector

> 要約: 匂いや魔力など、範囲で気付く感覚を自作するときの「気付く側」のインターフェースです。相手が範囲に入ると`OnSpatialChange`が呼ばれます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使いどころ
音に気付かせたいだけなら、できあいの[hearing_detector_component](../hearing_detector_component/README.md)を使います。このインターフェースを継承するのは、標準に無い感覚を作るときです。

気付かれる側の[spatial_sense_emitter](../spatial_sense_emitter/README.md)と必ず組で作り、`EmitterType`に相手の型を書きます。その型と、それを継承した型だけに反応するので、匂いと魔力のように何種類あっても混ざりません。

`@experimental`なので、使った島は公開できません。公開する島では、[mesh_component](../mesh_component/README.md)の`EntityEnteredEvent`などで作ります。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 匂いの元に付ける
smell_emitter_component<public> := class<final_super>(component, spatial_sense_emitter):
    var Registration<private>:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (NewRegistration := RegisterEmitter[]):
            set Registration = option{NewRegistration}

    OnEndSimulation<override>():void =
        if (Active := Registration?):
            Active.Cancel()
        set Registration = false
        (super:)OnEndSimulation()

# 匂いを嗅ぐ側に付ける。同じ entity のメッシュが、嗅げる範囲になる
smell_detector_component<public> := class<final_super>(component, spatial_sense_detector):
    EmitterType<override>:castable_subtype(spatial_sense_emitter) = smell_emitter_component

    var Registration<private>:?cancelable = false
    # 今、範囲に入っている匂いの元
    var Nearby<private>:[]smell_emitter_component = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (NewRegistration := RegisterDetector[]):
            set Registration = option{NewRegistration}
        else:
            Print("匂いの検出を登録できなかった")

    OnEndSimulation<override>():void =
        if (Active := Registration?):
            Active.Cancel()
        set Registration = false
        set Nearby = array{}
        (super:)OnEndSimulation()

    # ここでは記録だけ。Active は続けて何度も来るので、重ねて入れない
    OnSpatialChange<override>(Emitter:spatial_sense_emitter, State:sense_detection_state)<transacts>:void =
        if (Source := smell_emitter_component[Emitter]):
            Others := for (Other : Nearby, Other <> Source):
                Other
            if (State = sense_detection_state.Active):
                set Nearby = Others + array{Source}
            else:
                set Nearby = Others

    # 反応はこちらのループで起こす
    OnSimulate<override>()<suspends>:void =
        var WasSmelling:logic = false
        loop:
            IsSmelling := logic{Nearby.Length > 0}
            if (IsSmelling <> WasSmelling):
                set WasSmelling = IsSmelling
                if (IsSmelling?):
                    Print("匂いがする")
                else:
                    Print("匂いが消えた")
            Sleep(0.1)
```

どちらのcomponentも、始まりで登録し、終わりで`Cancel()`します。登録しないと、お互いに気付きません。

## 動きと注意点
### 少なくとも片方にメッシュが要る
メッシュの無い`entity`は点として扱われ、点と点では何も起きません。サンプルは、嗅ぐ側にメッシュを付けて範囲にしています。逆に、匂いの元にメッシュを付けて「匂いが広がる範囲」にしてもかまいません。範囲に使うメッシュは、当たり判定の設定を重なり（Overlap）にします。標準の`cube`のままでは、入ろうとした人が押し出されます。

### OnSpatialChangeの中では記録だけする
`OnSpatialChange`はトランザクションの中で呼ばれ、`SendDown`のようなロールバックできない関数は呼べません。中では変数に書くだけにして、知らせるのは`OnSimulate`のループで行います。

v44.00では、重なっている間に`Active`が何度も届き、匂いの元を`RemoveFromEntity`で外すと最後に`Inactive`が1回届きました。回数を数えて「何個あるか」を求めると合わなくなります。サンプルは、同じ相手を外してから入れ直しています。

### 登録に失敗するとき
`RegisterDetector[]`は、すでに登録しているときや、componentではないクラスで呼んだときに失敗します。`Cancel()`した後なら、もう一度登録できます（v44.00）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Paired with a `spatial_sense_emitter`, implement this interface on a `component` to mark it as a sense detector. Detects from a point at the entity's transform.
# A `mesh_component` can be added to the entity to define a detection volume.
# A detector detects a sense when either an emitter is inside a detector's volume or a detector is inside an emitter's volume.
# On detection, `OnSpatialChange` is invoked.
spatial_sense_detector<native><public> := interface:
    # The emitter type this detector pairs with.
    EmitterType<public>:castable_subtype(spatial_sense_emitter)

    # Enrolls this detector in the perception system so it can perceive emitters. Fails if the implementer is not a `component`, or is already enrolled. Cancel the returned cancelable to unenroll.
    RegisterDetector<final><public>()<transacts><decides>:cancelable = external {}

    # Fires on overlap changes between this detector and a paired emitter.
    OnSpatialChange<native_callable><protected>(Emitter:spatial_sense_emitter, State:sense_detection_state)<transacts>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `EmitterType` | `castable_subtype(spatial_sense_emitter)` | 気付く相手の型。必ずオーバーライドする。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `RegisterDetector` | 気付く側として登録する。戻り値の`Cancel()`で外す。 |
| `OnSpatialChange` | 重なりが変わったときにエンジンから呼ばれる。オーバーライドして使う。 |

## 関連
- [sense_detection_state](../sense_detection_state/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
