# Creator Portal の分析画面とコミュニティの投稿

> 要約: 分析や収益の画面が見られない、コミュニティに投稿してFortniteへ出したい。そんなときの、役割の違いと手順と制限をまとめます。
> 対象: UEFN v44.10 ／ 確かさ: 公式ドキュメント

## 見えない画面がある場合

分析・収益・コミュニティの画面は、見られる役割（Owner / Administrator / Publisher）が画面ごとに違います。もし画面が見えない場合は、不具合と決めつける前に、自分の役割を確かめてみてください。

また、コミュニティの投稿をFortnite内に出すと、文字数・画像・審査の条件が変わります。

## 画面ごとの使い方

### 1. Creator Portalの構成

内容の領域には、既定でプロジェクト一覧が出ます。チーム（または「チーム無し（自分だけ）」）を切り替えて、見るプロジェクトを選びます。プロジェクトを選ぶと公開ページが開き、プロジェクトごとのメニューが出ます。

アカウント全体のメニューは、次の通りです。

- 開発者プロフィール
- Analytics（最大10島）
- Monetization
- Reports（複数の島の分析をCSVでまとめて出す）
- Community

Campaignsは、スポンサー枠のキャンペーンです（[SponsoredRowCampaigns](SponsoredRowCampaigns.md)）。

### 2. Account Analytics（アカウント全体の分析）

見られるのは、Owner・Administrator・Publisherです。CollaboratorとPlaytesterは見られません。島は一度に10個までで、最終公開日と現在のCCUで並べ替えできます。

| 画面 | 内容 |
|---|---|
| Active Players | 日ごとのユニーク人数とCCU。CCUは1分刻み・直近8時間で、各値はその1分内の最大 |
| Key Metricsの表 | 直前の同じ長さの期間との変化つき。島を選ぶと、その島のプロジェクト分析へ移る |
| Trends | Impressions・Clicks・CTR・Plays・5分の離脱率・平均セッション時間・Day 1 / Day 7リテンション |
| Lifetime Engagement | 期間の指定に関係なく、2023年3月からの累計 |

Active Playersの人数は、島ごとに数えます。同じ人が複数の島で遊ぶと、島の数だけ入るので注意してください。

Trendsで指標が対応しない区分けは灰色になり、選ぶと対応する最初の区分けに切り替わります。島をまたいで合計できない指標は合計線が出ず、島ごとの線になります。リテンションは遅れて確定し、データの無い日は灰色の帯になります。

### 3. コミュニティの分析

こちらを見られるのはOwnerだけです。出るのは、島にリンクしたチャンネルが1つ以上あるコミュニティだけです。

コミュニティ一覧には、フォロワー数と最新の活動が出ます。開発者ページからのフォローは、最初のコミュニティのフォローになります。詳細では、チャンネルごとの反応・返信・投稿数・最新の活動が分かります。

プロジェクトのCommunity Channelsページは、投稿の表です。状態はIn review（審査待ち）・Live・Flagged（審査に通らない）の3つです。

ほかにHighlighted（Fortniteでハイライト）、In Lobby（ロビーのMOTD。出るのは投稿から最長90日）、イベントの開始・終了、Interestedの数があります。

ここでのInterestedは、参加者数ではありません。開始前に押した数で、始まるとボタンはJump Inに変わります。参加者数として報告しないようにしましょう。表の更新は1分に1回で、CSVで出せます。

### 4. コミュニティの投稿（Fortniteへ出す）

投稿は、題・本文・サムネイルで作ります。サムネイルは任意で、無い場合はラマの画像になります。下書きの保存と予約投稿もできて、「Drafts & scheduled」から開きます。

「Fortnite & Communities」を選ぶと、Fortnite向けの欄が必須になります。

| 欄 | 制限 |
|---|---|
| 短い題 | 50文字まで・絵文字不可 |
| 説明 | 1,000文字まで・プレーンテキストと絵文字だけ |
| 画像 | 1920 x 1080（ロビーに出すと下に文字が重なります） |

Fortniteが対応する絵文字は少ないので、プレビューで確かめてください。

短い題と画像は、フォロー欄・開発者ページ・島の詳細ページ・ロビーのMOTDに出ます。ロビーのオプションをオンにした最新2件が、MOTDの最初の2枠に出ます。

コミュニティ限定の投稿であれば、イベントにTwitchやYouTubeのリンクを付けられます。Fortniteに出すイベントはFortnite内で行うものだけで、外部リンクは付けられません。Discoverタブのコミュニティイベント行は試験中で、全員には出ません。

投稿はすぐウェブに出て、Fortniteへは審査の後に出ます。公開中の投稿を直すと、再審査が通るまでFortniteから下げられてしまいます。軽い手直しのつもりでも注意してください。

もし審査に通らなかった場合は、理由がメールに届きます。異議申し立てをするか、編集して再提出できます。

島の所有を移すと、その島はそれまでのチャンネルにリンクできなくなります。チャンネル自体は残るので、新しい所有者が新しいチャンネルを作ります。

## 確認したこと
- 公式ドキュメント（2026-12-17に確認）: この記事の内容と数字は、公式ドキュメントの記載です。

## 関連
- [PublishDiscoverAndPayouts](PublishDiscoverAndPayouts.md)
- 公式ドキュメント（2026-12-17に確認）: [Creator Portalの概要](https://dev.epicgames.com/documentation/fortnite/creator-portal-overview-in-fortnite-creative)、[Account Analytics](https://dev.epicgames.com/documentation/fortnite/account-analytics-overview-in-fortnite)、[コミュニティの分析](https://dev.epicgames.com/documentation/fortnite/communities-analytics-in-fortnite)、[コミュニティの投稿](https://dev.epicgames.com/documentation/fortnite/creating-content-for-communities-in-fortnite)
