# post_process_device.BlendIn

> 要約: ポストプロセス効果を、起動した`Agent`に対してだけ設定された強度までブレンドインし始める。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Starts blending in the post process effect to the set strength only for the instigating `Agent`.
BlendIn<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: BlendingInCompleteEvent が 1 回出た。同じデバイスの BlendInForAll では出なかった。
- 片側だけ確認（v44.00 実機）: `BlendInForAll → 3 秒 → BlendOutForAll → 3 秒 → Disable → BlendInForAll → Enable → BlendIn(P) → ResetForAll。完了イベントの累計` → `| inAll: inDone=0 outDone=0 | outAll: inDone=0 outDone=0 | off: inDone=0 outDone=0 | inOff: inDone=0 outDone=0 | on: inDone=0 outDone=0 | inP: inDone=1 outDone=0 | reset: inDone=1 outDone=0 `

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

blendin_example := class(creative_device):
    @editable
    Device:post_process_device = post_process_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人に効果をブレンドインする。
        Device.BlendIn(Agent)
```
