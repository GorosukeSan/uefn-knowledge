# audio_player_device.Register

> 要約: 起動時に音声を再生する対象として `Agent` を登録する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Adds `Agent` as a target to play audio from when activated.
Register<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Register(P) → Play(P) → 0.3 秒 → Stop(P) → Hide → Show → Unregister(P) → UnregisterAll → Disable → Enable` → `no error`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 起動時に音声を再生する対象として `Agent` を登録する。
register_example := class(creative_device):
    @editable
    Target:audio_player_device = audio_player_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Register(Agent)
```
