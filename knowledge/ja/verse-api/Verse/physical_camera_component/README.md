# physical_camera_component

> 要約: 実物のカメラのように、センサーの大きさとレンズの焦点距離で写り方を決めるカメラです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
「35 mmのレンズで撮った感じ」のように、写真や映像の言葉で画を決めたいときや、手前をぼかしたいときに使います。画角の数字だけで足りるなら、[perspective_camera_component](../perspective_camera_component/README.md)のほうが簡単です。

## 使い方
`Lens`と`Body`は、中の値を一つずつ書き換えるのではなく、丸ごと入れ替えます。今の値を残したまま一部だけ変えるなら、`CloneCameraLens`で写します。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 元のレンズを写して、焦点距離とピントだけ変える
MakePortraitLens<constructor>(Source:camera_lens, FocusCentimeters:float)<computes> := camera_lens:
    FocalLengthMillimeters := 85.0
    FocusDistance := option{FocusCentimeters}
    CloneCameraLens<constructor>(Source)

# physical_camera_componentと同じentityに付ける
portrait_lens_component<public> := class<final_super>(component):
    @editable
    FocusCentimeters<public>:float = 300.0

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Camera := Entity.GetComponent[physical_camera_component]):
            set Camera.Lens = MakePortraitLens(Camera.Lens, FocusCentimeters)
```

焦点距離は、長いほど狭く、大きく写ります。同じ焦点距離でも、センサーの幅が大きいほど広く写ります。

## 動きと注意点
- 足した直後は、焦点距離12 mm、F値2.8、センサーの幅24 mmです（v44.00）。かなり広く写る組み合わせなので、レンズは最初に決めておきます。
- ピントの距離は最初は未設定で、そのままではぼけません（[camera_lens](../camera_lens/README.md)）。
- `Lens`と`Body`には`@editable`が付いていないので、コードから入れます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Camera that is physically based, determining its view properties in a manner more consistent with a physical camera
physical_camera_component<native><public> := class<final_super>(camera_component):
    # Camera’s body settings.
    #  This contains sensor settings, e.g. film or digital camera sensor, shutter speed, etc
    var Body<public>:camera_body = external {}

    # Lens of the camera
    var Lens<public>:camera_lens = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Body` | `camera_body` | センサーの大きさ、ISO、シャッターの秒数。 |
| `Lens` | `camera_lens` | 焦点距離、F値、ピントの距離。 |

## 関連
- [camera_body](../camera_body/README.md)
- [camera_lens](../camera_lens/README.md)
- [camera_component](../camera_component/README.md)
- [レンズで決めるカメラ（learn.gorosuke.net）](https://learn.gorosuke.net/component-docs/camera/physical-camera-component/)
