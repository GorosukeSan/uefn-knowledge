# アクセス指定子（既定は internal・読み書きの分離・経路全体の可視性）

> 要約: 指定子を書かなければ internal（同じモジュール内だけ）で、外からは「Unknown identifier」（3506）になる。`var<private> X<public>` で「外からは読めるが書けない」フィールドにできる。外から使うには、メンバーだけでなく経路上のモジュールすべてが見えている必要がある。公開範囲を決めるときに参照する。
> 対象: UEFN v43.00 ／ 確かさ: 公式ドキュメント（節 6 を除く）

## 問題 / 背景
- `<public>` の付け忘れがアクセス拒否ではなく「見つからない」エラーになるので、原因に気づきにくい。
- メンバーを public にしても、それを含むモジュールが internal だと外から使えない。
- 公開した var は外から自由に書き換えられ、不変条件が壊れる。

## 解決策

### 1. 既定は internal（公式ドキュメント）
クラスのメンバーも含め、指定子なしは internal（private ではない）。他のモジュールから使うものには `<public>` を明示する。class の `<private>` / `<protected>` も外からは「Unknown identifier」（3506）として見える。

### 2. 読み取りと書き込みを分ける（公式ドキュメント）
```verse
using { /Verse.org/Simulation }

# 経路上のモジュールにも <public> を付ける（3）
economy<public> := module:
    # 外からは読めるが書けないフィールド。書き込みは Deposit / TrySpend の入口だけ
    wallet<public> := class:
        var<private> Balance<public>:int = 0

        Deposit<public>(Amount:int)<transacts>:void =
            set Balance += Amount

        TrySpend<public>(Amount:int)<decides><transacts>:void =
            Amount <= Balance
            set Balance -= Amount

# 別のモジュールの class。HUD を更新する処理から Refresh、購入の処理から Buy を呼ぶ
wallet_hud<public> := class:
    Wallet<public>:economy.wallet = economy.wallet{}

    Refresh<public>():void =
        Print("所持金 {Wallet.Balance}")   # 読むことはできる

    Buy<public>(Price:int):void =
        # set Wallet.Balance -= Price は書けない（型エラー）。公開した入口を呼ぶ
        if (Wallet.TrySpend[Price]):
            Refresh()
```
（型チェック済み・v44.00）
書き込みの範囲は読み取りの範囲以下でなければならない。公開する可変状態は原則この形にする。`var<protected> X<public>` / `var<internal> X<public>` の実例は v43.00 の標準 API の digest にもある。

### 3. 経路のすべてが見える必要がある（公式ドキュメント）
`Game.Systems.MaxPlayers` を外から使うには、`Systems` モジュールにも `<public>` が必要。アセットフォルダのモジュールを公開宣言するとき（→ [NameResolutionAndModules](NameResolutionAndModules.md) の 4）も、親から子まで全段に `<public>` を付ける。

### 4. 使える場所・付けられる指定子（公式ドキュメント）
- `<protected>` / `<private>` はクラス / interface の中でだけ意味がある。モジュールスコープの定義に protected を付けるとエラー。
- 型エイリアスに付けられるのは `<public>` と `<internal>` だけ（`<protected>` は付けられない）。internal の型の public エイリアスは作れない。
- 特定のモジュールにだけ公開する `<scoped{...}>` や getter / setter アクセサは、v43.00 時点では UEFN のユーザーコードで使えるかどうか確かめていない（未検証）。

### 5. 公開範囲は狭く始める（公式ドキュメント）
公開範囲は広げられるが狭められない（public → private は互換性を壊す）。まず internal で作り、API が固まってから public にする（→ [PublishCompatibilityRules](PublishCompatibilityRules.md)）。

### 6. `class<unique><internal>` はコンストラクターだけ内部にする（片側だけ確認: v43.00 の digest に対する外部の型チェッカーで確認しただけで、UEFN のビルドでは確認していない）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# ライブラリ側のモジュール
tasks<public> := module:
    # 型は外から見える（戻り値・引数・フィールドの型に使える）が、外から task_runner{} で作れない
    task_runner<public> := class<unique><internal>:
        Owner<public>:entity          # フィールドはコンストラクターより狭くできない

        Run<public>()<suspends>:void =
            Sleep(1.0)

    # 生成はライブラリ側の関数だけが行う
    StartRunner<public>(Owner:entity):task_runner =
        task_runner{Owner := Owner}

# 利用者側の component。シミュレーションが始まると、ライブラリの関数で受け取って使う
task_user_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        Runner := tasks.StartRunner(Entity)   # 型として受け取れる
        Runner.Run()
```
（型チェック済み・v44.00）
- 「実行時にだけライブラリ側が作るクラス」に使う。利用者は型として受け取れるが生成できない。
- **フィールドの可視性はコンストラクターより狭くできない**（3593「Data member … less accessible than the constructor」）。`class<internal>` のフィールドに `<private>` を付けると出る。読み取りだけ公開するなら `var<private> X<public>` ではなく `var<internal> X<public>` のようにコンストラクター以上の範囲にする。
- `<internal>` のメンバーは**同じ System モジュールの Kit サブモジュール（サブフォルダ）からも見える**。System 内の補助関数・内部イベントは `<internal>` でよく、Kit のために `<public>` にしなくてよい。

## アンチパターン
- 外から読みたいだけのフィールドを `var X<public>` にする。
- モジュールの中のメンバーにだけ `<public>` を付けて、モジュール自体に付け忘れる。
- `class<internal>` のフィールドを `<private>` にする（3593）。

## 関連
- [NameResolutionAndModules](NameResolutionAndModules.md)
- [PublishCompatibilityRules](PublishCompatibilityRules.md)
- [CompileErrorCodes](CompileErrorCodes.md)
