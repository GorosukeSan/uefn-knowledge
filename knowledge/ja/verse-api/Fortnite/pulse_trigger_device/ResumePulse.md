# pulse_trigger_device.ResumePulse

> 要約: 停止した位置からダメージパルスを再開する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Resumes the damage pulse from the last position where it was stopped.
ResumePulse<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Begin → End → ResumePulse → End` → `no error`
