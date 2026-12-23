# Verse.GetSecondsSinceEpoch

> 要約: UNIX 時刻（1970-01-01 UTC からの秒、うるう秒なし）を float で返す。値は「トランザクション時刻」で、フレームの先頭でだけ更新される。同じフレーム内・同じトランザクション内では何度呼んでも同じ値。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Returns the number of seconds since January 1, 1970 UTC, ignoring leap seconds. I.e, this function implements Unix time. This function always returns the same value within the same transaction.
GetSecondsSinceEpoch<native><public>()<reads>:float
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetSecondsSinceEpoch() の値` → `plausible 1796534622.484000`
- 片側だけ確認（v44.00 実機）: `小数部（ミリ秒の刻み）` → `ms=727.999926 sec=0.728000`
- 確認済み（v44.00 実機、Sleep(1.5) と GetSimulationElapsedTime の差の両方と一致）: `Sleep(1.5) の前後で GetSecondsSinceEpoch と GetSimulationElapsedTime の差。Sleep(0.0) と Sleep(-1.0) の進み` → `epoch=1.512000 sim=1.511297 zero=0.033390 negative=0.000000`

## 注意点
- UEFN ではフレームごとに更新される。UEFN 実機（v44.00）: 続けて 2 回で差 0、`Sleep(0.0)` の後で 0.033（1 フレーム）、`Sleep(1.0)` の後で 1.035、20 万回のループの前後で 0（同じフレームの中では変わらない）。小数部はミリ秒の刻み（`0.728`）。

## 例
```verse
# 時刻を整数の秒にする（失敗しうるので <decides>）
NowSeconds()<reads><decides>:int = Floor[GetSecondsSinceEpoch()]
```
