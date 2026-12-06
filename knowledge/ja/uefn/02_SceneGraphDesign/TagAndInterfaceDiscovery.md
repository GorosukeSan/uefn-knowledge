# タグと interface キャストによる疎結合な発見

> 要約: 参照を持てない／持ちたくない相手は、Verse タグで探し、`interface` へのキャストで「その能力を持つものだけ」を操作する。対象を増やすのはタグか component を付けるだけで済む。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（項目 4 のタグ関数は v43.00 で確認済み。項目 6 は未検証。他は digest の宣言）

## 問題 / 背景
- NPC の振る舞い（npc_behavior）などはエディター参照を持てない。
- 「全機能を強制終了」「種類を問わず一括 ON/OFF」を個別の参照で書くと、対象を足すたびに改修が要る。

## 解決策

### 1. 実行時のタグ付け・外し
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /Verse.org/SceneGraph }

target_tag<public> := class(tag){}

# 付けた entity を target_tag の目印にするマーカー component
target_marker_component<public> := class<final_super>(component):
    var TagKey:?tag_key = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        set TagKey = option{Entity.AddTag(target_tag{})}

    OnEndSimulation<override>():void =
        if (Key := TagKey?, Entity.RemoveTag[Key]) {}
        (super:)OnEndSimulation()
```
（型チェック済み・v44.00）
- 「付けた entity を狙われる目印にする」だけのマーカー component も同じ形で作れる（実行時に AddComponents しても機能）。
- 相手側は `GetSimulationEntity[].FindDescendantEntitiesWithTag(tag)` で探して公開関数を呼ぶ。受け側が非実行中なら `<decides>` の失敗で無視。
- `AddTag` は `tag_key` を返し、`RemoveTag[Key]` で外す。検索結果の順序には依存しない。

### 2. タグ ＋ interface キャストで一斉操作
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /Verse.org/SceneGraph }

exit_tag<public> := class(tag){}

exitable<public> := interface:
    Exit<public>():void

# この entity の子孫のうち exit_tag が付いたものから、exitable な component だけを探して Exit を呼ぶ
exit_all_component<public> := class<final_super>(component):
    ExitAll():void =
        for:
            Tagged : Entity.FindDescendantEntitiesWithTag(exit_tag)
            AnyComponent : Tagged.GetComponents()
            Target := exitable[AnyComponent]
        do:
            Target.Exit()

    # 呼ぶ側の例: 何かの合図のあとに 1 回だけ一斉に終了させる
    OnSimulate<override>()<suspends>:void =
        Sleep(5.0)
        ExitAll()
```
（型チェック済み・v44.00）
- 注意: `AddTag` はタグのインスタンス（`target_tag{}`）を取るが、`FindDescendantEntitiesWithTag` はタグの型そのもの（`exit_tag`）を取る。インスタンスを渡すと型エラーになる（v44.00 の digest の宣言）。
- 対象に加えるのは「interface を実装してタグを付ける」だけ。

### 3. 標準 interface（enableable）で種類を問わず ON/OFF
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

enable_all_component<public> := class<final_super>(component):
    SetAll(On:logic):void =
        for (C : Entity.GetComponents(), T := enableable[C]):
            if (On?) then T.Enable() else T.Disable()

    # 呼ぶ側の例: 動いている間は無効にし、終了時に必ず戻す
    OnSimulate<override>()<suspends>:void =
        defer:
            SetAll(true)
        SetAll(false)
        Sleep(5.0)
```
（型チェック済み・v44.00）
- mesh / light / interactable を同じコードで扱える（for 条件の失敗フィルター）。
- `OnSimulate` 冒頭の `defer: SetAll(true)` で、除去・終了時に戻す。
- v42 までは `Enable()` すると AutoPlay オフのサウンド / パーティクルまで再生されてしまう不具合があり、v43.00 のリリースノート（破壊的変更）で修正されたと記載されている。この挙動を前提にしたコードが無いか確認する。

### 4. デバイスもタグで探す
`FindCreativeObjectsWithTag(tag)` → デバイス型へキャスト → 距離最小など（[EditableDesign](EditableDesign.md) の 3）。
- v43 で `creative_device` / `creative_object` にもタグ関数（`AddTag` / `ContainsTag` / `ContainsAnyTag` / `ContainsAllTags` / `RemoveTag` / `RemoveAllTags` / `RemoveAllTagsExcept`）が入った。Verse から付けたタグも `FindCreativeObjectsWithTag` で見つかり、`RemoveTag` で見つからなくなる（確認済み（v43.00））。デバイスやプロップの役割を実行時に付け替えて、同じ検索で拾える。エディタで付けたタグと扱いが違うかは v43.00 時点で未確認。

### 5. tag_view は使わない
v43 で `tag_view` は非推奨になった。v42 までは `tag_view` / `GetTags` が使えた。移行先は `has_tags`。

### 6. 受け手の component が自分でタグを付ける（未検証: ビルドとログ設計まで。実機のプレイは未確認）
- エディタでタグを付け忘れると、入力などのイベントが届かない。受け手の component が `OnBeginSimulation` の先頭で `Entity.AddTag(...)` する（v43 で entity が `has_tags` を実装）。
- 送る側は `OnBeginSimulation` の順番に依存しないよう「最初のイベントが来たときにタグ付きの entity を集めてキャッシュ」する。エディタのタグと自己登録の重複を除いて 1 回だけ送り、`OnEndSimulation` でキャッシュを捨てる。起動ログで「送り先の数」と受け手の数が一致することを確かめる。
- v44.00 時点（確認は v43.12）では、MCP から entity にタグ（`tag_component`）を書けない。component が自分に `AddTag` する形にすると、配置の設定が要らない（[EditableDesign](EditableDesign.md) の 11）。

## アンチパターン
- 付けたタグを OnEndSimulation で外さない。
- 一斉操作の対象をコードに列挙する。

## 関連
- [EditableDesign](EditableDesign.md)
- [SubscriptionAndCancelables](SubscriptionAndCancelables.md)
- [GameLoopStepPattern](GameLoopStepPattern.md)
