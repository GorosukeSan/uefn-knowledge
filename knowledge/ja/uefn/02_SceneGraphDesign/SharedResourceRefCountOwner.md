# 共有デバイス・共有設定の「持ち主」を 1 つ作る（人ごとの参照カウント）

> 要約: 1台のデバイスを2つの仕組みで使っていて、片方で「外す」をしたら、もう片方の分まで外れてしまう。そんなときのために、人ごとに付けた回数を数える「持ち主」を作る方法を紹介します。
> 対象: UEFN v43.12 ／ 確かさ: 未検証（コード読みとログの確認まで。実機のプレイ確認は無い）

## 外すと他の分まで外れる

例えば、三人称操作の制御デバイス1台を、2つの場所で共有して使っていたとします。このとき片方でRemoveFromを呼ぶと、もう片方の分まで外れてしまいました。

v44.00時点では、デバイスが付けた回数を数えるAPIは見当たりません（未検証）。「他の人の分まで外すRemoveFromAll」に当たるAPIも同じです。

全体に効くミックスのような、後勝ちの共有設定も同じで、順番しだいで上書きされます。登録を外した側に掛け直しが走ることもあるので、詳しくは[EventOrderingAndCompletionContract](EventOrderingAndCompletionContract.md)の3を見てください。

## やり方

### 1. 人ごとに数える持ち主を作り、全systemがそれ経由で付け外しする

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 持ち主（自作）。Attach / Detach は実際にデバイスへ付け外しする処理（ここでは省略）
shared_device_owner<public> := class<final>:
    var Counts:[player]int = map{}

    Attach(P:player):void = {}
    Detach(P:player):void = {}

    # 0 → 1 のときだけ実際に付ける
    Acquire<public>(P:player):void =
        N := Counts[P] or 0
        if (set Counts[P] = N + 1) {}
        if (N = 0) then Attach(P)

    # 1 → 0 のときだけ実際に外す
    Release<public>(P:player):void =
        N := Counts[P] or 0
        if (N > 0, set Counts[P] = N - 1) {}
        if (N = 1) then Detach(P)

    # 退出・リスポーンなどで強制的に 0 へ
    ForceRelease<public>(P:player):void =
        N := Counts[P] or 0
        if (set Counts[P] = 0) {}
        if (N > 0) then Detach(P)

# 使う側の system: 同じ持ち主を共有し、直接デバイスを触らず Acquire / Release だけを呼ぶ
zone_user_component<public> := class<final_super>(component):
    Owner:shared_device_owner = shared_device_owner{}   # 実際は全 system で 1 つを共有する

    OnEnter<public>(P:player):void =
        Owner.Acquire(P)

    OnLeave<public>(P:player):void =
        Owner.Release(P)
```

shared_device_ownerが「持ち主」です。0から1になったときだけ実際に付けて、1から0になったときだけ実際に外します。

使う側のsystemは全部この持ち主を共有して、デバイスは直接触らずにAcquireとReleaseだけを呼びます。こうしておけば、片方が解放しても、もう片方の分は残ります。

プレイヤーが退出したりリスポーンしたりする場合は、ForceReleaseで必ず0に戻してあげてください。

### 2. 記録と実際の状態がずれる経路を押さえる

気をつけたいのがリスポーンです。カメラデバイスが外れると、「記録は一人称なのに、画面は三人称」になります。リスポーンのイベントで、記録も戻してあげましょう。

切り替えカメラの場合は、OnEndSimulationを書いておかないと、途中で停止したときに固定カメラが残ります。デバイスが見つからないときは、付けずに通常の状態のまま動くようにしておきます。

### 3. 入力の対応付け（Mapping）にも同じ形がある

UIの入力対応付け（input_mapping）も、表示している間だけ参照カウントで付け外すのが基本です。詳しくは[03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md)の1と5にまとめています。付けっぱなしにすると、EscやEがUI側に取られてしまいます。

「外さずに、出すたびに付け直す」という書き方もあります。途中参加で一度付け損ねると二度と付かない、という問題への対応の候補ですが、実機では確かめていません。

もしこちらを採るなら、参照カウントはそのまま使ってください。キャラクターの出現などをきっかけに、付け直されるかを確かめる形にします（[03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md)の5）。

## やってしまいがちな書き方

共有デバイスを複数のsystemが直接付け外しすると、片方がもう片方の分まで外してしまいます。付け外しは、必ず持ち主を通してください。

## 確認したこと
- 未検証: このページの持ち主の作り方は、コード読みとログの確認までで、実機のプレイでは確かめていません。コードはv44.00で型チェック済みです。
- 未検証: デバイスが付けた回数を数えるAPIや、RemoveFromAllに当たるAPIが無いこと（v43.12のドキュメントとコード読み）。
- 片側だけ確認: 入力対応付けを付けっぱなしにするとEsc / EがUI側に取られること（v43.12の実機）。
- 未検証: 「出すたびに付け直す」書き方。

## 関連
- [EventOrderingAndCompletionContract](EventOrderingAndCompletionContract.md)
- [03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md)
- [PlayerStateTags](PlayerStateTags.md)
