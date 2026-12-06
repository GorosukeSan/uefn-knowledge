# 公開後の互換性の規則（削除・改名・エフェクト・指定子）

> 要約: Verse では公開した定義は削除も改名もできず、種類も変えられない。戻り値とエフェクトは狭める方向、引数は広げる方向だけ変えられ、override 可能なメソッドは何も変えられない。最初は厳しく（final・internal・エフェクト少なめ）公開すると後から緩められる。未検証: UEFN の島の公開でどこまで強制されるかは未確認。
> 対象: UEFN v44.00 ／ 確かさ: 公式ドキュメント

## 問題 / 背景
- 公開時の互換性チェックで、削除・改名・指定子の変更がエラーになる。
- 後から変えられない指定子（`<castable>`、closed enum、persistable）を、最初に深く考えずに付けがち。

## 解決策

### 1. 定義（公式ドキュメント）
- public な定義の削除、改名（削除＋追加と同じ扱い）、種類の変更（class → struct など）は公開時にエラー。
- 値は変えてよい。型は狭める方向（rational → int など）なら変えてよい。現在の島の実装では、不変の値を更新すると新しく立ち上がる島のインスタンスに反映される。

### 2. 関数とメソッド（公式ドキュメント）
- final のメソッドとモジュール関数は、戻り値を狭める、引数を広げる、エフェクトを減らす、型パラメータの制約を緩める、デフォルト付きの名前付き引数を足す、ができる。
- 非 final のインスタンスメソッドは、引数・戻り値・エフェクトのどれも固定。
- オーバーロードは削除できない。
- エフェクトは減らすのは互換、増やすのは破壊的変更。将来状態を読むかもしれない関数は、今は純粋でも `<reads>` を付けておく。
- `<reads>` の無い関数（`<computes>` など）は「同じ入力に同じ出力」を約束したと見なされ、公開後に本体を変更できない。未検証（UEFN の島での適用）。公開 API に安易に `<computes>` を付けない。

### 3. クラスの指定子（公式ドキュメント）
| 変更 | 可否 |
|---|---|
| 非 final → final、非 unique → unique、abstract → 非 abstract | 可 |
| その逆 | 不可 |
| `<castable>` を付ける・外す | 不可（サブクラスにも引き継がれる） |
| `<final_super>` を外す、親を変える | 不可 |
| 継承関係の追加 | 非 abstract クラスだけ可（abstract・interface は固定） |
- `enum` の closed / open は公開後に変えられない前提で選ぶ。増え得るもの（武器種・敵種）は open、増えないもの（方角・基本状態）は closed。
- persistable の規則 → [PersistableTypeRules](PersistableTypeRules.md)。

### 4. アクセス（公式ドキュメント）
広げられるが狭められない。コンストラクタのアクセスも同じ。

### 5. 標準 API 側の運用（digest の差分とリリースノートで確認）
- v42.40 → v43.00 で消えた標準 API は、v42.40 の digest で `@experimental` だったもの（`progress_quest_objective`、`FieldOfViewDegrees`）か、experimental な機能の付属物（Scene Graph カメラ用の定数 `GlobalModifierPosition`、v42 の Progression の quest のメンバー。個々には印が無い）だった（ほかにアイテムアセットの `<protected>` フィールド1件）。experimental な機能の API は、v43.00・v44.00 では予告なく削除・改名されたものがあった。公開する島で使えないだけでなく、検証用コードでも次の版で壊れる前提で使う。
- 非 experimental の API は消さずに `@deprecated {Message := "Use ... instead."}` を付けて残し、移行先を示す形になっている（`/Fortnite.com/Marketplace` の `GetPurchasedEntitlements` / `price_vbucks`、v43 の `tag_view` など）。自作の公開 API を置き換えるときも、旧名を残して新名へ転送する形にする。
```verse
using { /Verse.org/Simulation }

score_rules<public> := module:
    # 新しい名前
    PointsForHits<public>(Hits:int)<reads>:int =
        Hits * 10

    # 旧い名前は消さず、新しい名前へ転送する（引数・戻り値・エフェクトは変えない）
    ScoreForHits<public>(Hits:int)<reads>:int =
        PointsForHits(Hits)
```
（型チェック済み・v44.00）
- v43.12 → v44.00 でも同じ運用だった（digest の差分で確認）。消えた API（`fort_dampen_rotation_camera_modifier` / `fort_dampen_translation_camera_modifier`、`fort_skydive_component.TerminalVelocity` など、`fort_locomotion_component.SprintSpeed`、`weighted_loot_pool.Options`、`health_component.HealthPools`、Perception の `GetCurrent*Data`、`FarClippingPlaneDistance`）は、いずれも v43.12 の digest で `@experimental` だった機能のもの。v44.00 では、experimental の機能は正式版になる版で形が変わってから解除された（カメラ・移動・Health は、削除・分割と同時に `@experimental` が外れた）。
- 公開できるようになったもの・まだできないもの（リリースノート（v44.00）。実際に公開を通したかは未確認）:
  - 公開できる: Scene Graph カメラ・camera modifier・modifier stack、Health / Damage パイプライン、Custom Player Character（Fort Player Template と Cosmetic API）、移動の component（`fort_locomotion` など。digest で `@experimental` が外れたもの）。
  - experimental のまま（公開できない）: Scene Graph Input、Scene Graph Navigation、NPC への outfit（`guard_template`）、LootPools、FOV の camera modifier（`fort_field_of_view_camera_modifier`）、`timer` / `playable`、`classifiable_subset`。
  - `@experimental` の有無は版ごとに digest で確かめる（→ [ApiBehaviorGotchas](ApiBehaviorGotchas.md) の 8）。
- `/UnrealEngine.com/Temporary/SpatialMath` は非 experimental なので、いきなり消さずに非推奨の告知から段階的に移す運用になっている（リリースノート（v44.00）→ [SpatialMathTypes](SpatialMathTypes.md) の 5）。
- 新しい名前の追加は `@available {MinUploadedAtFNVersion := ...}` で「その版以降にアップロードした島だけに見せる」ガードを付けて行っている（→ [NameResolutionAndModules](NameResolutionAndModules.md)）。

### 6. 言語バージョンでの非推奨（公式ドキュメント）
非推奨の書き方は、まず保存時の警告として出て、言語バージョンを上げたときにエラーになる。Version 1 で非推奨になったもの: 失敗し得る式を `set` の中に置くこと（明示的な処理が必要）、改行とカンマなどの区切りを混在させた暗黙のブロック、`local` を普通の識別子として使うこと。古いサンプルを移植するときにつまずきやすい。

### 7. 使えなくなったコードは「クラスと `@editable` を残し、中身だけコメントアウト」する（確認済み（v43.00〜v43.12。ビルドと全 entity の読み戻し））
- 実験的な API の廃止・非推奨で中身が使えなくなったとき、クラス本体やフィールドを消すと、レベルに置いた component が保存時に配置から外れる（参照切れで検証が落ちることもある）。クラス・`@editable`・enum は残し、API を呼ぶ部分だけコメントアウトして、実行時に「無効」とログで知らせる。後で grep で戻せるよう印（例: `[EXP-OFF]`）を付ける。
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 中身が使えなくなった component。クラスと @editable は残す（消すと配置から外れる）
old_effect_component<public> := class<final_super>(component):
    @editable
    EffectSeconds<public>:float = 2.0

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        # [EXP-OFF] 廃止された API を呼んでいた部分。戻すときはこの印で探す
        # PlayRemovedEffect(EffectSeconds)
        Print("old_effect_component は無効になっている")
```
（型チェック済み・v44.00）
- 実験的な識別子は digest の `@experimental` を機械的に拾い、全 `.verse` と突き合わせて洗い出す。同名の自作変数との誤検出は除く。
- クラスを消す整理は、レベルとプレハブの全 entity に該当 component が 0 件であることを MCP で確かめた別の作業にする。

## アンチパターン
- 公開 API を abstract・非 final・public で始める。
- 型を値として扱うつもりが無いのに `<castable>` を付ける（外せなくなる）。

## 関連
- [PersistableTypeRules](PersistableTypeRules.md)
- [ApiBehaviorGotchas](ApiBehaviorGotchas.md)
- [SpatialMathTypes](SpatialMathTypes.md)
- [NameResolutionAndModules](NameResolutionAndModules.md)
