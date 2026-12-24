# perspective_camera_component

> 要約: 遠くの物ほど小さく写る、普通のカメラです。`FieldOfView`で写る広さを変えられます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
固定視点、肩越し、見せ場など、たいていのカメラはこれで作ります。遠近をなくしたいなら[orthographic_camera_component](../orthographic_camera_component/README.md)、焦点距離で決めたいなら[physical_camera_component](../physical_camera_component/README.md)です。

## 使い方
`FieldOfView`は横の画角で、単位は度ではなくラジアンです。度で考えたい場合は、`Deg * PiFloat / 180.0`で直してから入れます。次の例は、写っている間に画角を狭めて、じわっと寄って見せるカメラです。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

# perspective_camera_componentと同じentityに付ける
slow_zoom_component<public> := class<final_super>(component):
    @editable
    WideDegrees<public>:float = 80.0

    @editable
    NarrowDegrees<public>:float = 40.0

    @editable
    ZoomSeconds<public>:float = 3.0

    # カメラを画面に出す側が呼ぶ
    Zoom<public>()<suspends>:void =
        if (Camera := Entity.GetComponent[perspective_camera_component]):
            var Elapsed:float = 0.0
            loop:
                Rate := if (R := Elapsed / ZoomSeconds, R < 1.0) then R else 1.0
                Degrees := WideDegrees + (NarrowDegrees - WideDegrees) * Rate
                set Camera.FieldOfView = Degrees * PiFloat / 180.0
                if (Rate >= 1.0):
                    break
                StartTime := GetSimulationElapsedTime()
                Sleep(0.0)
                set Elapsed += GetSimulationElapsedTime() - StartTime
```

カメラを画面に出す手順は[camera_director_component](../camera_director_component/README.md)にあります。

## 動きと注意点
- 足した直後の値は約1.57（π/2）で、90度です（v44.00）。
- 範囲は確かめられません。v44.00では、`90.0`のような度のつもりの値も、`0.0`や負の値もそのまま入りました。写りがおかしいときは、まず単位を疑ってみてください。
- 値は画面が16:9のときの角度です。横に長い画面では、縦に写る範囲はそのままで、横が広く写ります。端に見せたくない物があるなら、16:9の画面だけで判断しないようにします。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Simple perspective camera.
perspective_camera_component<native><public> := class<final_super>(camera_component):
    @editable
    # Horizontal field of view in radians, specified for an aspect ratio of 16:9. This is then used to calculate an effective horizontal field of view for the display’s real aspect ratio.
    # If for example the screen is an ultrawide (21:9, or 32:9 being common ultrawide aspect ratios), then in practice the actual horizontal field of view will be wider.
    # This is known as the Hor+ view scaling method and is generally accepted to be the best solution for ultrawide displays.
    var FieldOfView<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `FieldOfView` `@editable` | `float` | 横の画角（ラジアン、16:9の画面で）。 |

## 関連
- [camera_component](../camera_component/README.md)
- [Scene Graphのカメラ](../../../uefn/03_UI_Presentation/SceneGraphCamera.md)
- [画角とズーム（learn.gorosuke.net）](https://learn.gorosuke.net/component-docs/camera/perspective-camera-component/)
