# Verse コーディング規約（チェック項目）

> 要約: 書き方がバラバラで、レビューで肝心の不具合を見落としてしまう、というときに使う点検項目の一覧を紹介します。AIが書いたコードの確認にも使えます。
> 対象: UEFN v43.00

## なぜ揃えるのか

成否をlogicに変える書き方、指定子の順、usingの順、アクセス指定子の省略などが人によって違うと、レビューの目がそちらに取られます。その結果、ロールバックや二重サブスクライブのような、本当に直したい不具合を見落としてしまいます。

根拠は公式ドキュメント（Verse book）を先にして、無ければ広く使われている書き方に揃えています。

## 書き方のルール

### 式の書き方

- 失敗する可能性がある式をlogicにするときは`logic{式}`です。`if (式) then true else false`は使いません。
- logicの判定は`X?`と`not X?`です。`X = false`や`X = true`は使いません。
- 不等は`X <> Y`です。
- 失敗する可能性がある式のデフォルト値は`or`で付けます（`Floor[...] or 0`）。

関数の引数に、インデントで書くアーキタイプ（`Call(my_type:`の後で改行してフィールドを並べる形）を直接書くと、ビルドエラーになりました。いったんローカル変数に作ってから渡してください。正規表現でまとめて変換するとファイルが壊れやすいので、直すのは手作業がオススメです。

### 指定子・アクセス

エフェクト指定子は`<decides><transacts>`の順にしています。広く使われている書き方に合わせた慣例で、順番で意味は変わりません。標準APIでは`interactable_component.Start`のように`<transacts><decides>`の順で書かれているので、digestからコピーした宣言を並べ替える必要はありません。

アクセス指定子は、公開するものに`<public>`を付け、システム内のヘルパーは`<internal>`、派生用のフックは`<protected>`、状態は`<private>`にします。

componentを直接継承するクラスには`<final_super>`を付け、基底は`<abstract><final_super>`にします。付け忘れると3680になります。その派生には、付けても付けなくても大丈夫です。

`Log`という名前は使わないでください。`/Verse.org/Verse`のLog関数とぶつかって、3588や3532になります（[名前衝突・モジュール公開・ファイル名の一意性](NameResolutionAndModules.md)）。

### ファイル・モジュール

- usingは「エンジン標準 → 自プロジェクト → アセット」の順に、空行で区切ります。
- 1システムは1モジュール、1ファイルは1役割です。小さな汎用関数も、役割ごとにファイルを分けます。
- .verseのファイル名は、プロジェクト全体で一意にします。

### ログ

Printには`[component名]`の接頭辞を付けます。どこから出たログか、すぐ分かります。`Sleep(Inf)`などの待機の後ろにはログを書きません。そこまで到達しないためです。

### 必須チェック（バグの原因になりやすい所）

ここは不具合に直結しやすい所です。順番に見ていきましょう。

- 副作用のある関数を、ifの条件や`not`の中で呼んでいないか（[失敗コンテキストでのロールバック](FailableRollback.md)）
- Subscribeの戻り値を捨てていないか（[Subscribeのcancelable管理](SubscriptionLifecycle.md)）
- raceの中で待つ関数に、待たずにすぐreturnする場合が無いか（[race / sync / branchの使い方とハマりどころ](RaceSyncBranch.md)）
- spawnした遅延処理に、世代のチェックがあるか（[spawnした遅延処理を世代番号で無効化する](SpawnGenerationGuard.md)）
- 永続weak_mapに、決めた読み書きの関数以外から触っていないか（[セーブデータ（persistable）の読み書きとスキーマ変更](SaveDataPatterns.md)）
- scene_eventを`true`で消費していないか（[自前eventの待ち方](CustomEventsAndAwaitLoops.md)）
- intとfloat、optionと中身のように、型の違う値を`=`で比べていないか（[比較・数値・文字列の落とし穴](EqualityAndNumericPitfalls.md)）
- 複数のタスクがAwaitしているeventを、1回のSignalで1つだけ再開させるキューとして使っていないか。Awaitしていたタスクはすべて再開します（[eventとtaskの意味](EventAndTaskSemantics.md)）
- 外から書き換えられたくないvarを、`var<private> X<public>`にしているか（[アクセス指定子](AccessSpecifiers.md)）

### 設計の書き方

ここからは、設計のルールです。

**二重否定は書かないでください。** 成功の判定は`X.GetSuccess[]`で、`not X.GetError[]`は使いません。エラーを捕まえたい場合の`if (X.GetError[])`は大丈夫です。自作の関数名やフラグも、否定形を重ねないようにします。

**返し方は「ロールバックされたくないか」で決めます。** ロールバックされたくない副作用があるなら`result`、副作用が無ければ`<decides>`です。非同期やno_rollbackを含むならresultか`logic`にします。`<suspends>`は`<decides>`にできません（[エフェクト指定子とno_rollback](EffectSpecifiersAndNoRollback.md)）。

**一緒に増減するmapは1つにまとめます。** 同じキーで同時に追加・削除するmapがいくつもあるなら、値を1つのstructにまとめて、mapを1つにします。varを持つ（持つ可能性がある）場合はclassです。

**同時にtrueにならないlogicは並べないでください。** 優先順位で1つに決めるフラグがいくつもあるなら、enum1つにします。どれを優先するかもenumの値で表せます。モードを設定値で切り替えるより、状態そのものを表すサブクラスにすれば`@editable`が要りません（[`AbstractBaseAndKitPattern.md`](../02_SceneGraphDesign/AbstractBaseAndKitPattern.md)の10・11）。

**文字列は比べないでください。** 種類はenumにします。「空文字は未設定」という扱いはoptionにします（`@editable`の文字列は、最初に読む所で1回だけoptionにします）。手打ちの文字列IDは、直接の参照か1か所の定数にします。数値の-1を「無効」の意味で使っている所も、optionにします。文字列を使うのは、タグ・通信プロトコル・セーブのキー・画面に出す文章だけです。

**stringをmessageに変換する関数は作りません。** MCPから入れられないmessageの欄は、派生クラスのoverrideで持たせてあげましょう。

**属性は上の行に書きます。** `@editable`などの属性は1行に1つ書き、フィールドは次の行から始めます。`{ … ; … }`や`if (…): 文`のように1行に詰めず、改行してインデントします。

**`@editable`はクラスの先頭にまとめます。** 並び順をスクリプトで検査して直すようにしておくと、崩れません。

**管理と機能を分けます。** 状態とそのルール、状態を変える関数、読む関数は管理側に置きます。表示の切り替えやイベントの送受信をする機能側は、状態を持たずに管理側の関数を呼びます。管理側は機能側を直接参照せず、イベントで知らせるだけです。複数の機能が同じ数え方や一覧を持っていたら、管理側へ移してください。配置済みのcomponentのクラス名は変えずに、中身を管理用のクラスへ移します。

**基底は共通の流れだけにします。** 基底の中でキャストして派生の種類を見分けたり、派生が`<final>`で決める値を実行時に聞き直したりして、分岐しないようにします。派生だけが使うフィールドも、基底には置きません（[`AbstractBaseAndKitPattern.md`](../02_SceneGraphDesign/AbstractBaseAndKitPattern.md)の10）。

**コメントは説明だけにします。** 関数・クラス・引数の説明を書いて、日付や記録番号、「従来は〜」は変更履歴の文書へ移します。「なぜそうしたか」だけは、言い換えて残しましょう。

### 規約に沿った例

（型チェック済み・v44.00）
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

この扉は、状態をenum1つで持ち、`@editable`を先頭にまとめています。アイテムの付与は条件の外で受け取って、`GetSuccess[]`で成否を判定しています。`<final_super>`やPrintの接頭辞も、上のルールの通りです。

### 静的チェックの運用

ロールバック、`Sleep`の後の世代チェック忘れ、サブスクライブの戻り値を捨てている所、小文字のローカル変数名などは、grepで候補を出せます。

静的チェックのスクリプトは、初回の結果をベースラインとして保存します。そして、ベースラインから増えた指摘だけを失敗（終了コード1）にするのがオススメです。既存の指摘を一度に直さなくても、同じ種類の問題が新しく増えるのを防げます。精度の低い項目は「候補」と明記してベースラインに入れ、ベースラインの更新は人が承認します。

外部の型チェッカーでOKが出ても、最後はUEFNのBuildAllで確かめてください（[コンパイルエラー番号と回避策](CompileErrorCodes.md)の8）。

### 公式の命名・書式

変数・定数・関数・フィールド・メソッド・モジュール（パスの途中の名前も）はPascalCaseです。class / struct / enumとその列挙子はsnake_case、型パラメータは小文字1文字か短い名前にします。インデントは4スペースです。

識別子に使えるのはASCIIだけなので、日本語の名前は付けられません。単独の`_`は予約されています。また、`<# ... #>`はネストでき、行の途中にも書けます。コメントを含むコードを丸ごと無効にしたいときに使います。

### AIに参照させる資料

Book of Verseの構文の確認用ページにある「実例」のコードは、コンパイルできることを確かめていない（NoCompile）もので、本編の決まり（クラスの中の型なし定義など）に合わない書き方も混じっています。本編の、テストが付いたコード例を優先してください。

書籍のサンプルも、そのまま写さず、ビルドで確かめましょう。

## やってしまいがちなこと

根拠を確かめずに「自分の好み」で統一するのは避けましょう。また、logicのフラグをいくつも並べて状態を表すと、組み合わせの優先順位をあちこちで判定することになります。

## 関連
- [名前衝突・モジュール公開・ファイル名の一意性](NameResolutionAndModules.md)
- [失敗コンテキストでのロールバック](FailableRollback.md)
- [エフェクト指定子とno_rollback](EffectSpecifiersAndNoRollback.md)
- [アクセス指定子](AccessSpecifiers.md)
- [コンパイルエラー番号と回避策](CompileErrorCodes.md)
