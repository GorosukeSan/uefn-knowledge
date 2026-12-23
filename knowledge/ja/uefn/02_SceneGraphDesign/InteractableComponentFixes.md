# interactable_component の修正点と注意（v44.00）

> 要約: インタラクトできるはずの物が反応しない、距離の外から使えてしまう。そんなときに関係する、v44.00で直ったと告知された`interactable_component`の不具合3件と、v43.12以前での回避方法を紹介します。
> 対象: UEFN v44.00 ／ 確かさ: 公式ドキュメント（v44.00 のリリースノート。実機では確かめていない）

## どんなときに困るのか

v44.00のリリースノートで、`interactable_component`と`basic_interactable_component`の不具合が3件直ったと告知されています。距離の外から使える、開始前に無効にすると二度と有効にならない、実行時に足すと反応しない、の3つです。v43.12以前の版では回避が必要でした。

インタラクト対象を実行時に組み立てる作り方は、この不具合に当たりやすいです。`AddComponents`でinteractableの派生を足したり、開始前にDisableしておいたり、距離で制限したりする場合ですね。

しかも症状は「反応しない」だけです。原因が自分のコードなのか不具合なのか、切り分けにくいのが困るところです。

## 回避するには

これから紹介する回避策は、どれも推測で、公式に書かれているものではありません（未検証）。もし回避策をすでに入れている場合は、直ったことを確かめるまで外さないでください。

### 1. プロンプトの距離より遠くからインタラクトできた（v44.00で修正）

プロンプトが出る距離の外からでも使えてしまう不具合です。距離の値そのものは公開されていません。

v43.12以前で距離を保証したい場合は、`StartedEvent`などのハンドラの中でプレイヤーとの距離を自分で測ります。遠ければ無視してあげましょう。

### 2. 開始前に無効にしたcomponentが再び有効にならなかった（v44.00で修正）

配置時や初期化時など、ゲーム開始前にDisableした`interactable_component`は、後からEnableしても有効になりませんでした。

v43.12以前では、開始後に1回Disableするか、有効のまま置いて`CanInteract`を失敗させて止めます。下のコードは後者の書き方です。

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

gated_interactable_component<public> := class<final_super>(basic_interactable_component):
    var Open:logic = false

    # 無効化 (Disable) の代わりに、条件で止める
    CanInteract<override>(Agent:agent)<decides><reads>:void =
        Open?

    # 呼ぶ側: ゲーム開始の合図を受けた処理から呼ぶ
    SetOpen<public>(Value:logic):void =
        set Open = Value
```
（型チェック済み・v44.10）

Disableを使わずに、Openがfalseの間は`CanInteract`が失敗するようにしています。ゲーム開始の合図を受けた処理からSetOpenを呼んであげれば、そこからインタラクトできるようになります。

### 3. 実行時に足したcomponentが、メッシュが先にあると反応しなかった（v44.00で修正）

すでにメッシュがあるentityに、実行時に`interactable_component`を足すと、プレイヤーがインタラクトできませんでした。

v43.12以前では、interactableを足してからメッシュを足します。または、両方を持ったentityをprefabか`entity{}`の組み立てで先に作って、`AddEntities`で出します。

ちなみに、実行時に作る見えない箱で標準のインタラクト表示を出す話は、[RuntimeEntityConstruction](RuntimeEntityConstruction.md)の12にあります。

## 決めつけないように

反応しないときに、すぐ自作のロジックが悪いと決めつけないようにしましょう。先に、この3件に当てはまらないかを確かめてみてください。

## 確認したこと
- 3件が直ったことは、公式ドキュメント（v44.00のリリースノート）の告知が元です。実機では確かめていません。
- 未検証: v43.12以前向けの回避策。どれも推測です。

## 関連
- [RuntimeEntityConstruction](RuntimeEntityConstruction.md)
- [SceneGraphApiConstraints](SceneGraphApiConstraints.md)
- [interactable_componentのAPI](../../verse-api/Verse/interactable_component/README.md)
