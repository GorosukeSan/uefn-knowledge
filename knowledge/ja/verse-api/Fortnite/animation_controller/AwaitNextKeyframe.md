# animation_controller.AwaitNextKeyframe

> 要約: 次の `keyframe_delta` が終わるまで呼び出し側を待機させる（`<suspends>`）。アニメーションが中断された場合や再生中でない場合も戻る。戻った理由は `await_next_keyframe_result` で分かる。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation`

## 宣言
```verse
# Suspends at the callsite until the next `keyframe_delta` is finished. This will also return if the animation is aborted or not playing. See `await_next_keyframe_result` if your code needs to take different paths based on why `AwaitNextKeyframe` returned.
AwaitNextKeyframe<native><public>()<suspends>:await_next_keyframe_result
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）

## 実機での挙動
- 確認済み（v44.00 実機、戻り値（Reached）と、そのときの小道具の位置）: `小道具の animation_controller: GetState → 何も入れずに Play → SetAnimation（1 秒で上 300cm、次の 1 秒で前 200cm、OneShot）→ Play → AwaitNextKeyframe → 位置 → 最後まで` → `state=NotSet await=NotPlaying | set=Stopped play=Playing await=Reached moved=(L=0.000000,U=300.000000,F=0.345969) await=Reached moved=(L=0.000000,U=300.000000,F=200.000000) end=Stopped | stop moved=(L=0.000000,U=300.000000,F=200.000000) valid=1 ev=key1,key2,done`
- 片側だけ確認（v44.00 実機）: `動いている間に TeleportTo で別の所へ → AwaitNextKeyframe の結果と状態 → 元へ戻す` → `valid=1 teleport=1 await=no return in 5s state=Playing valid=1`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 再生を始めて、次のキーフレームに着くまで待つ。
awaitnextkeyframe_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        if (Controller := Prop.GetAnimationController[]):
            Controller.Play()
            Result := Controller.AwaitNextKeyframe()
            if (Result = await_next_keyframe_result.KeyframeReached):
                Print("次のキーフレームに着いた")
            else:
                Print("着く前に止まった")
```
