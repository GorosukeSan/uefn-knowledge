# エディタの起動パラメータと、UE・UEFN 間のアセット移行

> 要約: スクリプトからUEFNを起動すると選択画面やダイアログで止まる、UEのアセットを移したらUEFNで扱えない、というときに読むページです。
> 対象: UEFN v44.10 ／ 確かさ: 公式ドキュメント

## はじめに

自動処理からUEFNを起動すると、プロジェクトの選択画面やダイアログで止まってしまいます。起動パラメータを使うと、開くプロジェクトやマップ、ログの置き場まで指定できます。後半では、Migration ToolでUEとUEFNの間にアセットを移すときの注意を紹介します。

## 1. 起動パラメータ

渡し方は2つあります。既定の方法は、Epic Games LauncherのUnreal Editor for FortniteのManageで、Launch Optionsをオンにして起動引数の欄に書くやり方です。

実行ファイルを直接起動することもできますが、更新やサインインで問題が出る可能性があります。スクリプトなどで必要なときだけにしましょう。引数は空白区切りで、値に空白がある場合は引用符で囲みます。名前の大文字・小文字は区別されません。

| パラメータ | 働き |
|---|---|
| `-ValkyrieProject=<パス>` | 指定した`.uefnproject`を、プロジェクトブラウザを出さずに開く |
| `-ValkyrieMap=<マップ>` | 開くマップです。名前か、同名が2つあるときはContentフォルダからのパス。`-ValkyrieProject=`と一緒のときだけ有効。見つからないと最後に開いたマップを開き、ログに`LogValkyrie`の警告を出す |
| `-ABSLOG=<パス>` | ログを既定の`Saved\Logs`でなく指定のフルパスに書く。ファイル名が`.log`か`.txt`でないと既定の場所になる |
| `-unattended` | 人がいない前提で動く。ポップアップやメッセージボックスを抑止・自動応答して、起動が止まらない |

たとえば、次のように並べて渡します。

`-unattended -ValkyrieProject="<.uefnproject のフルパス>" -ValkyrieMap=<マップ名> -ABSLOG="<フォルダ>\<名前>.log"`

## 2. Migration ToolでUEとUEFNの間を移す

手順は次のとおりです。

1. Content Browserでフォルダやアセットを右クリックします。フォルダ（またはフォルダとアセットの混在）は**Migrate...**、アセットは**Asset Actions > Migrate...**です。
2. 移行先の`Content`フォルダを選びます。
3. Asset Reportで移す項目を確かめて、OKを押します。未保存のものがあると、保存するか聞かれます。

移せる向きは、UE → UE（同じか新しい版）、UE → UEFN、UEFN → UEFN（同じか新しい版）です。新しい版から古い版へは移せません。Content Browserには出ますが、開いて編集できないので注意してください。ブランドの知的財産のフォルダの内容も移せません。

元にできるのは、UE 5.1以降の版のUEFNかUEのプロジェクトです。移行先は最新のFortniteのUEFNか、UE 5.1以降のUEで、プロジェクトの`Content`フォルダを指定します。

このツールは検証をせず、移行先で使えるかを調べないままコピーします。UEFNはUEのすべてのアセット型を扱えるわけではありません。扱える型にも性能のための上限があって、たとえば静的メッシュは2万頂点までです。

マテリアルのテクスチャのような参照先も一緒に移るので、Reference Viewerで確かめましょう。Asset Reportでチェックを外すと、壊れたコンテンツになる可能性があります（移行先に同じものがあれば、外してよいことが多いです）。

UEFNが認識しない型を持ち込むと「未対応のアセットの型」として残り、セッションのテストができないことがあります。その場合は消してください。移行が終わったら、UEFNの検証を通します（[CheckinBlockersAndValidation](CheckinBlockersAndValidation.md)）。

## やってしまいがちなこと

新しいUEFNの版で作ったアセットを、古い版のプロジェクトへ移すのは避けましょう。移した後に検証しないと、公開の直前に落ちて気づくことになります。

起動の引数では、`-ABSLOG`の拡張子は`.log`か`.txt`にします。スクリプトから`-unattended`なしで起動すると、ダイアログで止まります。

## 確認したこと
- 公式ドキュメント（2026-12-17に確認）: 起動パラメータと、Migration Toolの内容。

## 関連
- [CheckinBlockersAndValidation](CheckinBlockersAndValidation.md)、[AutomationToolSecurity](AutomationToolSecurity.md)、[PerformanceMemoryAndProfiling](PerformanceMemoryAndProfiling.md)
- 公式ドキュメント（2026-12-17に確認）: [起動パラメータ](https://dev.epicgames.com/documentation/fortnite/editor-launch-parameters-in-fortnite)、[アセットの移行](https://dev.epicgames.com/documentation/fortnite/migrating-assets-from-unreal-engine-to-unreal-editor-for-fortnite)
