# spatial_sense_emitter

> 要約: 匂いや魔力など、範囲で気付く感覚を自作するときの「気付かれる側」のインターフェースです。登録している間だけ、相手に見つかります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使いどころ
音を出すだけなら、できあいの[hearing_emitter_component](../hearing_emitter_component/README.md)を使います。自作するときは、気付く側の[spatial_sense_detector](../spatial_sense_detector/README.md)と組で作り、相手の`EmitterType`にこのcomponentの型を書いてもらいます。

`@experimental`なので、使った島は公開できません。

## 使い方
中身はほとんど要りません。[component](../component/README.md)と一緒に継承し、`RegisterEmitter[]`で登録します。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 光っている間だけ気付かれる、魔法の石
magic_stone_component<public> := class<final_super>(component, spatial_sense_emitter):
    var Registration<private>:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        StartGlow()

    OnEndSimulation<override>():void =
        StopGlow()
        (super:)OnEndSimulation()

    # もう光っているときは、登録が失敗するので何も変わらない
    StartGlow<public>():void =
        if (NewRegistration := RegisterEmitter[]):
            set Registration = option{NewRegistration}

    StopGlow<public>():void =
        if (Active := Registration?):
            Active.Cancel()
        set Registration = false
```

気付く側と組み合わせた全体のコードは、[spatial_sense_detectorのサンプル](../spatial_sense_detector/README.md)にあります。

## 動きと注意点
登録は自動では行われません。`OnBeginSimulation`で登録し、`OnEndSimulation`で必ず`Cancel()`します。外さずに消えると、気付いた側に終わりの知らせが届かないままになります。

`RegisterEmitter[]`は、次のときに失敗します（v44.00）。

- もう登録している。`Cancel()`した後なら、また登録できる
- componentではないクラスで呼んだ
- まだ`entity`に足していないcomponentで呼んだ

`entity`にメッシュが無ければ1つの点、あればその形全体が、気付かれる範囲になります。気付く側にもメッシュが無いと、どれだけ近づいても見つかりません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Paired with a `spatial_sense_detector`, implement this interface on a `component` to mark it as a sense emitter.
# Emits as a point at the entity's transform. A `mesh_component` can be added to the entity to define an emission volume.
# An emitter is detected when either an emitter is inside a detector's volume or a detector is inside an emitter's volume.
spatial_sense_emitter<native><public> := interface:
    # Enrolls this emitter in the spatial perception system so detectors can find it. Fails if the implementer is not a `component`, or is already enrolled. Cancel the returned cancelable to unenroll.
    RegisterEmitter<final><public>()<transacts><decides>:cancelable = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 関数
| 関数 | 説明 |
| --- | --- |
| `RegisterEmitter` | 気付かれる側として登録する。戻り値の`Cancel()`で外す。 |

## 関連
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
