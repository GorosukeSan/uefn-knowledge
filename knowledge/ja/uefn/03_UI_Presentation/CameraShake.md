# カメラシェイク（CameraShakeSource を持つ小道具を出し入れする）

> 要約: 特定の人や広い範囲のカメラを揺らしたいのに、VerseにシェイクのAPIが無い、遠景カメラだと揺れない、という場合のやり方です。
> 対象: UEFN v43.00 ／ 確かさ: 未検証（v43 digest の宣言に基づく。揺れる・揺れないの挙動と視点位置の一致は未検証）

## カメラの位置で決まる

Verseには、プレイヤー単位でカメラを揺らすAPIがありません（v44.00時点のdigestにありません）。

シェイクは、「Shake Sourceの減衰半径の内側に**カメラ**があるか」で決まります。なので、キャラクターから離れた遠景カメラでは、キャラクターの位置に小さい半径で出しても揺れません。

## やり方

### 1. CameraShakeSourceComponentを持つBPをpropとして出し入れする

CameraShakeSourceComponentを持つBPを、`creative_prop_asset`として用意します。揺らしたい位置にスポーンして揺らし、消して止めます。半径の内側にいるほかの人も揺れます。

減衰半径はBP側の設定なので、Verseからは変えられません。半径の違うBPを、別々の`creative_prop_asset`にしてください。

視点の位置は`GetViewLocation()`で取ります。これについては「見ている先ではなく、プレイヤーのカメラの座標を返した」という公開情報があります。2023年の時点の標準カメラの話で、カメラデバイスやScene Graphカメラの使用中は分かりません。見ている先は、`GetViewRotation()`の前方向へ伸ばして求めます。

### 個人の視点で揺らす

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }

# 置き場所: レベルに 1 つ置くデバイス。ボタンを押したプレイヤーのカメラを揺らす
# ShakeAsset は減衰半径が小さい BP
personal_shake_device<public> := class(creative_device):
    @editable
    Button:button_device = button_device{}
    @editable
    ShakeAsset:creative_prop_asset = DefaultCreativePropAsset
    @editable
    Seconds:float = 1.0

    OnBegin<override>()<suspends>:void =
        PressSubscription := Button.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            PressSubscription.Cancel()
        Sleep(Inf)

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

ボタンを押した人の視点の位置に、小さい半径のBPを出します。deferでDisposeしているので、Seconds秒たてば消えます。視点の位置が実際のカメラの位置と一致するかは、まだ確認していません。

### 2. カメラが遠いときは、広い範囲を覆う半径で1つ出す

小さい半径では、離れた遠景カメラまで届きません。範囲全体を覆う半径（カメラまでの距離より大きい値）のBPを、範囲の中心に1つ出しましょう。揺れないときは、まず「カメラの位置まで半径が届いているか」を確認してください。

### 広い範囲を揺らす

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }

# 置き場所: 範囲の中心に 1 つ置くデバイス。半径内のすべてのカメラを揺らす
# WideShakeAsset は、どのカメラまでの距離よりも減衰半径が大きい BP
wide_shake_device<public> := class(creative_device):
    @editable
    Button:button_device = button_device{}
    @editable
    WideShakeAsset:creative_prop_asset = DefaultCreativePropAsset
    @editable
    Seconds:float = 1.0

    OnBegin<override>()<suspends>:void =
        PressSubscription := Button.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            PressSubscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        spawn{Shake()}

    Shake()<suspends>:void =
        Result := SpawnProp(WideShakeAsset, GetTransform().Translation, IdentityRotation())
        if (Prop := Result(0)?):
            defer:
                Prop.Dispose()
            Sleep(Seconds)
```

こちらは、デバイスの位置に1つ出すだけです。

## やってしまいがちなこと

キャラクター位置に小さい半径で出しても、固定カメラや遠景カメラを使っている人は揺れないことがあります。揺れると期待しないようにしましょう。

## 確認したこと
- 未検証: このページはv43のdigestの宣言に基づいていて、実際に揺れるかどうかは確かめていません。コードはv44.00で型チェック済みです。
- 未検証: `GetViewLocation()`の位置と、実際のカメラ位置が一致するか（2023年の公開情報あり）。

## 関連
- [CameraDevices](CameraDevices.md)
- [CinematicSequenceDevice](CinematicSequenceDevice.md)
