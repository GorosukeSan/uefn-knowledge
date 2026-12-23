# animation_controller.IsValid

> 要約: この `animation_controller` の対象がまだ有効なら成功する（`<decides>`）。`Dispose` や外部要因で破棄されていると失敗する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation`

## 宣言
```verse
# Succeeds if this `animation_controller`s target is still valid (i.e., the target has not been disposed of either via `Dispose` or through any external system.)
IsValid<native><public>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 未検証 実機（v44.00）: `動いている間に TeleportTo で別の所へ → AwaitNextKeyframe の結果と状態 → 元へ戻す` の実行中に止まった（実行時エラーの可能性）
- 片側だけ確認（v44.00 実機）: `小道具の animation_controller: GetState → 何も入れずに Play → SetAnimation（1 秒で上 300cm、次の 1 秒で前 200cm、OneShot）→ Play → AwaitNextKeyframe → 位置 → 最後まで` → `state=NotSet await=NotPlaying | set=Stopped play=Playing await=Reached moved=(L=0.000000,U=300.000000,F=0.345969) await=Reached moved=(L=0.000000,U=300.000000,F=200.000000) end=Stopped | stop moved=(L=0.000000,U=300.000000,F=200.000000) valid=1 ev=key1,key2,done`
- 片側だけ確認（v44.00 実機）: `動いている間に TeleportTo で別の所へ → AwaitNextKeyframe の結果と状態 → 元へ戻す` → `valid=1 teleport=1 await=no return in 5s state=Playing valid=1`

## 例
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# この `animation_controller` の対象がまだ有効なら成功する（`<decides>`）。
isvalid_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        if:
            Controller := Prop.GetAnimationController[]
        then:
            if (Controller.IsValid[]):
                Print("IsValid が成功した")
            else:
                Print("IsValid が失敗した")
```
