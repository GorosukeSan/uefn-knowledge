# fort_ability_point

> 要約: ability の timeline 上のある時点で、独自の Verse の処理を server 上で実行する。継承して AbilityPoint を override し、そのサブクラスを ability に追加する。fort_ability_point 自体は追加しないこと。単体では何もしない。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Abilities`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4310}
# Runs custom Verse logic at one moment of the ability timeline, on the server. Subclass it and override AbilityPoint, then add the subclass to an ability. Do not add fort_ability_point itself: it does nothing on its own.
fort_ability_point<native><public> := class(fort_ability_timeline_element_point):
    # Called once when the timeline reaches Time. Canceled when the ability ends if it is still running; work started with `spawn` keeps running.
    AbilityPoint<native_callable><public>(AbilityEffect:ability_effect_component)<suspends>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}`（v43.10 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AbilityPoint](AbilityPoint.md) | timeline が Time に達したときに 1 回呼ばれる。ability の終了時にまだ実行中であればキャンセルされる。`spawn` で始めた処理は実行し続ける。 |
