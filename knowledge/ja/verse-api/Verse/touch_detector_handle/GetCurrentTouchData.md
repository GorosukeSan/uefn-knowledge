# touch_detector_handle.GetCurrentTouchData

> 要約: 触れている最中のemitterの、いまの`touch_data`を返す。検出が続いていなければ失敗する。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Perception`

## 使いどころ
こすれている間の火花の位置のように、接触点を追いかけたいときに使います。触れた瞬間の場所だけでよければ、イベントの`TouchData`で足ります。

## 使い方
イベントの`Detector`から呼び、引数には同じイベントの`Emitter`を渡します。どちらもhandleのままで大丈夫です。

```verse
using { /Verse.org/Perception }
using { /Verse.org/Simulation }

# 触れている間、接触点の数を 0.5 秒ごとに表示する
WatchContacts(Event:touch_detection_event)<suspends>:void =
    loop:
        if (Data := Event.Detector.GetCurrentTouchData[Event.Emitter]):
            Print("contact points: {Data.Hit.ContactPoints.Length}")
        else:
            break
        Sleep(0.5)
```
（型チェック済み・v44.10）

検出が終わると失敗するので、そのままループの出口になります。

## 動きと注意点
値は、衝突が続いている合図が来るたびに更新されます。v44.00で箱を検出箱へkeyframeで動かし入れた例では、触れたという通知が来ませんでした。keyframeで動かした物とプレイヤーやNPCのキャラクターは、触覚では検出できません。

v43.12までは、同じ名前の関数がdetectorのcomponentにありました。そちらはv44.00で無くなっています。

## 宣言
```verse
# Return the latest touch_data cached for Emitter. Succeeds while the detector has an open contact with it, fails otherwise. Refreshed on every continuing-collide signal.
GetCurrentTouchData<public>(Emitter:component_handle(touch_emitter_component))<transacts><decides>:touch_data = external {}
```

## 関連
- [touch_detection_event](../touch_detection_event/README.md)
- [touch_data](../touch_data/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
