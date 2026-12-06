# カメラシェイク（CameraShakeSource を持つ小道具を出し入れする）

> 要約: 特定のプレイヤーや広い範囲のカメラを揺らしたいとき。Verse にプレイヤー単位のシェイク API は無い（v44.00 時点）ので、CameraShakeSourceComponent を持つ BP を prop としてスポーンして揺らし、消して止める。シェイクは「減衰半径の内側に**カメラ**があるか」で決まるので、遠景カメラ中は半径を広い範囲に広げる。
> 対象: UEFN v43.00 ／ 確かさ: 未検証（v43 digest の宣言に基づく。揺れる・揺れないの挙動と視点位置の一致は未検証）

## 問題 / 背景
- Verse にプレイヤー単位でカメラを揺らす API が無い（v44.00 時点。v44.00 の digest の宣言に無い）。
- シェイクは「Shake Source の減衰半径の内側に**カメラ**があるか」で決まる。キャラクターから離れたカメラ（遠景カメラなど）では、キャラクター位置に小半径で出しても揺れない。

## 解決策

### 1. CameraShakeSourceComponent を持つ BP を prop として出し入れする
- CameraShakeSourceComponent を持つ BP を `creative_prop_asset` として用意し、揺らしたい位置にスポーンして揺らし、消して止める。
- 半径内の他のプレイヤーも揺れる。
- 減衰半径は BP 側の設定で、Verse からは変えられない。半径の違う BP を別々の `creative_prop_asset` として用意する。

### 個人の視点で揺らす
個人向けは `GetViewLocation()` の位置（視点）に小半径で出す。未検証: 視点位置が実際のカメラ位置と一致するかは未確認。

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }

# 置き場所: レベルに 1 つ置くデバイス。ボタンを押したプレイヤーのカメラを揺らす
# ShakeAsset は減衰半径が小さい BP
personal_shake_device<public> := class(creative_device):
    @editable Button:button_device = button_device{}
    @editable ShakeAsset:creative_prop_asset = DefaultCreativePropAsset
    @editable Seconds:float = 1.0

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Fort := Agent.GetFortCharacter[]):
            spawn{ShakeAt(Fort.GetViewLocation())}

    ShakeAt(Position:vector3)<suspends>:void =
        Result := SpawnProp(ShakeAsset, Position, IdentityRotation())
        if (Prop := Result(0)?):
            defer:
                Prop.Dispose()
            Sleep(Seconds)
```

### 2. カメラが遠いときは、広い範囲を覆う半径で 1 つ出す
- 小半径では、キャラクターから離れた遠景カメラに届かない。範囲全体を覆う半径（カメラまでの距離より大きい値）の BP を、範囲の中心に 1 つ出す。
- 揺れないときは、「カメラの位置まで半径が届いているか」を最初に確認する。

### 広い範囲を揺らす
（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }

# 置き場所: 範囲の中心に 1 つ置くデバイス。半径内のすべてのカメラを揺らす
# WideShakeAsset は、どのカメラまでの距離よりも減衰半径が大きい BP
wide_shake_device<public> := class(creative_device):
    @editable Button:button_device = button_device{}
    @editable WideShakeAsset:creative_prop_asset = DefaultCreativePropAsset
    @editable Seconds:float = 1.0

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        spawn{Shake()}

    Shake()<suspends>:void =
        Result := SpawnProp(WideShakeAsset, GetTransform().Translation, IdentityRotation())
        if (Prop := Result(0)?):
            defer:
                Prop.Dispose()
            Sleep(Seconds)
```

## アンチパターン
- キャラクター位置に小半径で出して、固定・遠景カメラ中のプレイヤーも揺れると期待する。

## 関連
- [CameraDevices](CameraDevices.md)
- [CinematicSequenceDevice](CinematicSequenceDevice.md)
