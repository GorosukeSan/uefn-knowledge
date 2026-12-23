# player_reference_device.GetAgent

> 要約: デバイスが現在参照している`agent`を`?agent`で返す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the `agent` currently referenced by the device.
GetAgent<public>():?agent = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、Register / Clear の前後で IsReferenced と一致）: `GetAgent → Register(P) → GetAgent・IsReferenced → GetStatValue → Activate → Clear → GetAgent・IsReferenced` → `agent0=none | register->agent=player isReferenced=1 stat=0 | clear->agent=none isReferenced=0`
<!-- CHK:BEGIN -->
- 確認済み（v44.00 実機、IsReferenced と GetAgent とイベント）: `Register → Activate → Disable → Activate・Register → Enable → Register → Clear。IsReferenced・GetAgent とイベントの累計` → `| start: ref=0 agent=0 stat=0 act=0 upd=0 fail=0 repl=0 | register: ref=1 agent=1 stat=0 act=0 upd=1 fail=0 repl=0 | activate: ref=1 agent=1 stat=0 act=1 upd=1 fail=0 repl=0 | disable: ref=1 agent=1 stat=0 act=1 upd=1 fail=0 repl=0 | activateOff: ref=1 agent=1 stat=0 act=1 upd=1 fail=0 repl=0 | enable: ref=1 agent=1 stat=0 act=1 upd=1 fail=0 repl=0 | registerAgain: ref=1 agent=1 stat=0 act=1 upd=2 fail=0 repl=1 | clear: ref=0 agent=0 stat=0 act=1 upd=2 fail=0 repl=1 | activateEmpty: ref=0 agent=0 stat=0 act=1 upd=2 fail=0 repl=1 `

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getagent_example := class(creative_device):
    @editable
    Device:player_reference_device = player_reference_device{}

    OnBegin<override>()<suspends>:void =
        Tracked := Device.GetAgent()
        if (Player := Tracked?):
            Print("参照中のプレイヤーがいる")
        else:
            Print("参照中のプレイヤーはいない")
```
