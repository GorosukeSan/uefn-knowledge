# animation_controller.GetState

> 要約: この `animation_controller` の現在の状態を `animation_controller_state` で返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation`

## 宣言
```verse
# Returns the current state of this `animation_controller`.
GetState<native><public>()<transacts>:animation_controller_state
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `小道具の animation_controller: GetState → 何も入れずに Play → SetAnimation（1 秒で上 300cm、次の 1 秒で前 200cm、OneShot）→ Play → AwaitNextKeyframe → 位置 → 最後まで` → `state=NotSet await=NotPlaying | set=Stopped play=Playing await=Reached moved=(L=0.000000,U=300.000000,F=0.345969) await=Reached moved=(L=0.000000,U=300.000000,F=200.000000) end=Stopped | stop moved=(L=0.000000,U=300.000000,F=200.000000) valid=1 ev=key1,key2,done`
- 確認済み（v44.00 実機、Playing / Paused / Stopped と、小道具の動き）: `2 秒で上 400cm → 0.5 秒で Pause → 0.5 秒待つ（止まっているか）→ Play で再開 → 0.5 秒で Stop → 位置（最初に戻るか）` → `pause=Paused up=100.175631 later=100.175631 | resume=Playing up=200.352597 | stop=Stopped up=200.352597`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# アニメーションの状態を読み、再生中でなければ再生する。
getstate_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        if (Controller := Prop.GetAnimationController[]):
            State := Controller.GetState()
            if (State = animation_controller_state.Stopped):
                Controller.Play()
            else if (State = animation_controller_state.AnimationNotSet):
                Print("アニメーションが設定されていない")
```
