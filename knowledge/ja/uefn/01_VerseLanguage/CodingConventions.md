# Verse コーディング規約（チェック項目）

> 要約: レビューや AI 生成コードの点検に使う規約の一覧。根拠は公式ドキュメント（Verse book）を先に、無ければ広く使われている書き方に揃える。式の書き方、指定子の順、`<final_super>`（3680）、必須チェック項目、設計の書き方を載せる。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（公式ドキュメントが根拠なのは「公式の命名・書式」「AI に参照させる資料」の節だけ。それ以外は慣例）

## 問題 / 背景
書き方の揺れ（logic 化、指定子の順、using の順、アクセス指定子の省略）が多いと、レビューで本質的なバグ（巻き戻し、二重購読）が見落とされる。

## 解決策

### 式の書き方
- 失敗式の logic 化は `logic{式}`。`if (式) then true else false` は使わない。
- logic の判定は `X?` / `not X?`。`X = false` / `X = true` は使わない。
- 不等は `X <> Y`。
- 失敗式の既定値は `or`（`Floor[...] or 0`）。
- 関数の引数に、インデントで書くアーキタイプ（`Call(my_type:` の後で改行してフィールドを並べる形）を直接書くとビルドエラーになった。いったんローカル変数に作ってから渡す（ビルドで確認（v43.10））。正規表現で一括変換するとファイルが壊れやすいので、直すのは手で。

### 指定子・アクセス
- エフェクト指定子の順は `<decides><transacts>`（広く使われている書き方に合わせた慣例）。順序で意味は変わらず、v43 digest の標準 API は `<transacts><decides>` の順で書いている（`interactable_component.Start` など）。digest からコピーした宣言を並べ替える必要はない。
- 公開メンバーは `<public>` を明示。システム内ヘルパーは `<internal>`、派生用フックは `<protected>`、状態は `<private>`。
- component は `<final_super>`（component 直系継承）。基底は `<abstract><final_super>`。component を直接継承するクラスに `<final_super>` が無いと 3680（ビルドで確認（v43.00））。その派生には付けても付けなくてもよい。
- `Log` という名前は使わない（`/Verse.org/Verse` の `Log` 関数とぶつかり 3588 / 3532 → [NameResolutionAndModules](NameResolutionAndModules.md)）。

### ファイル・モジュール
- using は「エンジン標準 → 自プロジェクト → アセット」の順に空行で区切る。
- 1システム = 1モジュール。1ファイル = 1役割（小さな汎用関数も役割ごとにファイルを分ける）。
- .verse ファイル名はプロジェクト全体で一意。

### ログ
- `Print` には `[component名]` の接頭辞を付ける。
- 待機（`Sleep(Inf)` 等）の後にログを書かない（到達しない）。

### 必須チェック（バグ直結）
- 副作用のある関数を if 条件・`not` の中で呼んでいないか（→ [FailableRollback](FailableRollback.md)）
- `Subscribe` の戻り値を捨てていないか（→ [SubscriptionLifecycle](SubscriptionLifecycle.md)）
- race の枝の待機関数に「即 return」の経路が無いか（→ [RaceSyncBranch](RaceSyncBranch.md)）
- spawn した遅延処理に世代チェックがあるか（→ [SpawnGenerationGuard](SpawnGenerationGuard.md)）
- 永続 weak_map に入口関数以外から触っていないか（→ [SaveDataPatterns](SaveDataPatterns.md)）
- scene_event を `true` で消費していないか（→ [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)）
- 型の違う値どうし（int と float、option と中身）を `=` で比べていないか（→ [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md)）
- 複数の待ち手がいる event を、1回の Signal で1人だけ起こすワークキューとして使っていないか（それまでに Await した全員が起きる。確認済み（v43.00）→ [EventAndTaskSemantics](EventAndTaskSemantics.md)）
- 外から書き換えられたくない var を `var<private> X<public>` にしているか（→ [AccessSpecifiers](AccessSpecifiers.md)）

### 設計の書き方（チェック項目。複数のプロジェクトで採った規約）
- **二重否定を書かない**。成功の判定は `X.GetSuccess[]`。`not X.GetError[]` は使わない。エラーを捕まえる意図の `if (X.GetError[])` はよい。自作の関数名・フラグも否定形を重ねない。
- **返し方は「巻き戻されたくないか」で決める**: 巻き戻されたくない副作用があるなら `result`、副作用なしなら `<decides>`、非同期や no_rollback を含むなら `result` か `logic`（`<suspends>` は `<decides>` にできない → [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)）。
- **同時に増減する map の束は 1 つにまとめる**: 同じキーで同時に追加・削除される map 群は struct に束ねて map 1 本にする。`var` を持つ（持ちうる）なら class。
- **互いに排他な logic を並べない**: 優先順位で 1 つに決める複数のフラグは enum 1 つにする（強さの順も enum の値で表せる）。モードを設定値で切り替えるより、状態そのものを表すサブクラスにすると `@editable` が要らない（[`AbstractBaseAndKitPattern.md`](../02_SceneGraphDesign/AbstractBaseAndKitPattern.md) の 10・11）。
- **文字列を比べない**: 種類 → enum、空文字 = 未設定 → option（`@editable` の文字列は読む入口で 1 回だけ option にする）、手打ちの文字列 ID → 直接の参照か 1 か所の定数、数値の番兵（-1 = 無効など）も option にする。文字列はタグ・通信の取り決め・セーブのキー・表示文だけ。
- **string → message の変換関数を作らない**。MCP から入れられない message の欄は、派生クラスの override で持たせる。
- **`@editable` はクラスの先頭にまとめる**（並びを機械的に検査・修正するスクリプトを置くと崩れない）。
- **管理と機能を分ける**: 状態とその決まり・変える入口・読む入口は管理側に置き、機能（表示の切り替え、イベントの送受信）は状態を持たず管理の入口を呼ぶ。管理は機能を知らず、イベントで知らせる。複数の機能が同じ数え方・一覧・判定を持っていたら上位へ上げる。配置済みの component のクラス名は変えず、中身を管理用のクラスへ移す。
- **基底は共通の流れだけ**: 基底が派生の種類で分岐しない（キャストで種類を見分ける、派生が `<final>` で決める値を実行時に聞き直す）。派生だけが使うフィールドを基底に置かない（[`AbstractBaseAndKitPattern.md`](../02_SceneGraphDesign/AbstractBaseAndKitPattern.md) の 10）。
- **コメントは説明、履歴は変更履歴へ**: コメントは関数・クラス・引数の説明に使い、日付・記録番号・「従来は〜」は変更履歴の文書へ移す。「なぜそうしたか」だけ言い換えて残す。

### 規約に沿った例
`@editable` を先頭に、排他な状態は enum、`<final_super>`、`Print` の接頭辞、`GetSuccess[]`、副作用は条件の外。
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Itemization }

# 互いに排他な状態は logic を並べず enum 1 つにする
door_state<public> := enum:
    Locked
    Opening
    Open

# 報酬の扉。エンティティに付けて置き、鍵を使う処理から TryUnlock を呼ぶ
reward_door_component<public> := class<final_super>(component):
    # @editable はクラスの先頭にまとめる
    @editable
    StartLocked<public>:logic = true

    @editable
    RequiredKeys<public>:int = 1

    var State<private>:door_state = door_state.Locked

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (not StartLocked?):
            set State = door_state.Open
        Print("[reward_door_component] 開始")

    # 判定は <decides>。否定の名前にしない（IsNotOpen のような名前は作らない）
    IsOpen<public>()<decides><transacts>:void =
        State = door_state.Open

    # 付与（副作用）は条件の外で受け、成否は GetSuccess[] で判定する
    TryUnlock<public>(Inv:inventory_component, Keys:int, Reward:entity):void =
        if (IsOpen[]):
            return
        if (Keys >= RequiredKeys):
            set State = door_state.Open
            Result := Inv.AddItemDistribute(Reward)
            if (Result.GetSuccess[]):
                Print("[reward_door_component] 報酬を渡した")
            else:
                Print("[reward_door_component] 開いたが報酬は渡せなかった")
```
（型チェック済み・v44.00）

### 静的チェックの運用（v43.00〜v43.12 の運用で得た方法）
- 過去のレビューで多かった不具合は grep で候補を出せる型（巻き戻り・`Sleep` 後の世代チェック欠落・購読の戻り値の捨て・小文字の局所名など）だった。静的チェックのスクリプトは、初回の結果を基準線として保存し、基準線から増えた指摘だけを失敗（終了コード 1）にすると、既存の指摘を一度に直させずに、書くたびに再発型を止められる。精度の低い項目は「候補」と明記して基準線に入れる。基準線の更新は人が承認する。
- 外部チェッカーの OK は、読んだファイル数と一緒に見る（→ [CompileErrorCodes](CompileErrorCodes.md) の 8）。

### 公式の命名・書式（公式ドキュメント）
- 変数・定数・関数・フィールド・メソッド・モジュール（パスの各段も）は PascalCase、class / struct / enum とその列挙子は snake_case、型パラメータは小文字1文字か短い名前。インデントは4スペース。
- 識別子は ASCII だけ（日本語名は不可）。単独の `_` は予約。
- `<# ... #>` はネストでき、行の途中にも書ける。コメントを含むコードを丸ごと無効化するときに使う。

### AI に参照させる資料（公式ドキュメント）
- Book of Verse のシンタックス確認用ページの「実例」コードは NoCompile で、本編の規則（クラスの中の型なし定義など）に合わない書き方が混じる。本編の、テスト付きのコード例を優先する。
- 書籍のサンプルには、v43.00 の UEFN のビルドでは通らない書き方が混じることがある。そのまま写さず、ビルドで確かめる（どの構文が通らないかは、ここでは確かめていない）。

## アンチパターン
- 規約の根拠を確認せずに「自分の好み」で統一する。
- 状態を logic のフラグを何本も並べて表し、組み合わせの優先順位をあちこちで判定する。

## 関連
- [NameResolutionAndModules](NameResolutionAndModules.md)
- [FailableRollback](FailableRollback.md)
- [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)
- [AccessSpecifiers](AccessSpecifiers.md)
- [CompileErrorCodes](CompileErrorCodes.md)
