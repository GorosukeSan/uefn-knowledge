# post_process_device.BlendOutForAll

> 要約: ポストプロセス効果を、全プレイヤーに対して強度0までブレンドアウトし始める。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Starts blending out the post process effect to 0 strength for all players.
BlendOutForAll<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `BlendIn(P) → 0.3 秒 → BlendOut(P) → BlendInForAll → BlendOutForAll → Reset(P) → ResetForAll → Disable(P) → Enable(P)` → `no error`
- 片側だけ確認（v44.00 実機）: `BlendInForAll → 3 秒 → BlendOutForAll → 3 秒 → Disable → BlendInForAll → Enable → BlendIn(P) → ResetForAll。完了イベントの累計` → `| inAll: inDone=0 outDone=0 | outAll: inDone=0 outDone=0 | off: inDone=0 outDone=0 | inOff: inDone=0 outDone=0 | on: inDone=0 outDone=0 | inP: inDone=1 outDone=0 | reset: inDone=1 outDone=0 `

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

blendoutforall_example := class(creative_device):
    @editable
    Device:post_process_device = post_process_device{}

    OnBegin<override>()<suspends>:void =
        Device.BlendOutForAll()
```
