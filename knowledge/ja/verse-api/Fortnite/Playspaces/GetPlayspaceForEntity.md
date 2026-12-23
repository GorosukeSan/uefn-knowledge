# Playspaces.GetPlayspaceForEntity

> 要約: このエンティティに関連づいた`fort_playspace`を返す。エンティティがシーンにいない場合は失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Playspaces`

## 宣言
```verse
# Returns an associated `fort_playspace` for this entity.  * Fails if this entity is not in the scene, and therefore not associated with a playspace.
(InEntity:entity).GetPlayspaceForEntity<native><public>()<transacts><decides>:fort_playspace
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `entity` の値に対して `X.GetPlayspaceForEntity(...)` と呼ぶ

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `プレイヤーのキャラクターの entity・シーンに入れた entity・入れていない entity で GetPlayspaceForEntity[] → GetPlayers の数（デバイスの GetPlayspace では 1）` → `char=ok(players=1) inScene=ok(players=1) offScene=fail`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/Playspaces }
using { /UnrealEngine.com/Temporary/Diagnostics }

getplayspaceforentity_example := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            Print("プレイスペース内のプレイヤー: {Playspace.GetPlayers().Length} 人")
```
