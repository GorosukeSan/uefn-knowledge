# animation_controller.Stop

> 要約: 再生を止めて最初のキーフレームに戻し、プロップのトランスフォームもリセットする。`Playing` か `Paused` の状態で呼べる。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation`

## 宣言
```verse
# Stops playback and resets the animation to the first keyframe. Also resets the prop transform. Calling this method is valid while the animation is in the `Playing` or `Paused` states.
Stop<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、GetState が Stopped と、小道具の高さが止まったこと）: `2 秒で上 400cm → 0.5 秒で Pause → 0.5 秒待つ（止まっているか）→ Play で再開 → 0.5 秒で Stop → 位置（最初に戻るか）` → `pause=Paused up=100.175631 later=100.175631 | resume=Playing up=200.352597 | stop=Stopped up=200.352597`

## 例
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 再生を止めて最初のキーフレームに戻し、プロップのトランスフォームもリセットする。
stop_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        if:
            Controller := Prop.GetAnimationController[]
        then:
            Controller.Stop()
```
