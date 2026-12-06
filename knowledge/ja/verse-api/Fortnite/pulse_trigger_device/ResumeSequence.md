# pulse_trigger_device.ResumeSequence

> 要約: 最後に停止した位置からダメージシーケンスを再開する。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
@deprecated {Message := "Use `ResumePulse` instead."}
# This function is deprecated. Use `ResumePulse` instead of this.
# Resumes the damage sequence from the last position where it was stopped.
ResumeSequence<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@deprecated {Message := "Use `ResumePulse` instead."}`: 非推奨

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Begin → End → ResumeSequence → End` → `no error`

## 注意点
- 非推奨。代わりに `ResumePulse` を使う。
