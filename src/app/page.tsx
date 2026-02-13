"use client";
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export default function page() {
  return (
    <div className="min-h-screen bg-[#f8fafd]">
      {/* ヘッダー */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <a href="https://www.iret.co.jp/" target="_blank" rel="noopener noreferrer">
            <div className="text-2xl font-bold text-[#0e4a7b]">アイレット株式会社</div>
          </a>
          <nav className="hidden md:flex space-x-6 text-sm">
            <a href="https://cloudpack.jp/service/" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-[#0e4a7b]">サービス</a>
            <a href="https://cloudpack.jp/about/" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-[#0e4a7b]">選ばれる理由</a>
            <a href="https://cloudpack.jp/casestudy/" target="_blank" rel="noopener noreferrer" className="text-gray-700 hover:text-[#0e4a7b]">導入事例</a>
          </nav>
        </div>
      </header>

      {/* ヒーローセクション */}
      <section className="bg-gradient-to-r from-[#0e4a7b] via-[#0e4a7b] to-[#1e90ff] text-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-lg md:text-xl mb-4 font-medium">データ活用の全工程をワンストップで実現</p>
            <h1 className="text-3xl md:text-5xl font-bold mb-6">
              Amazon Quick Suite with アイレット
            </h1>
            <p className="text-lg md:text-xl mb-8 leading-relaxed">
              データ収集・統合からAI分析、現場ワークフロー自動化、ダッシュボード可視化、<br className="hidden md:block" />
              セキュリティ強化までをワンストップで提供します。
            </p>
            <a href="#contact" className="inline-block bg-white text-[#0e4a7b] px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors">
              お問い合わせはこちら
            </a>
          </div>
        </div>
      </section>

      {/* 課題セクション */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0e4a7b] text-center mb-12">
            製造業・不動産業・小売業が抱える<br className="md:hidden" />業界特有のデータ課題
          </h2>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-[#e9f4fb] rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#0e4a7b] mb-4">製造業</h3>
              <p className="text-gray-700 leading-relaxed">
                現場作業や外観検査の属人化、AI活用のための教師データ不足、品質管理やトレーサビリティの難しさが課題です。
              </p>
            </div>
            <div className="bg-[#e9f4fb] rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#0e4a7b] mb-4">不動産業</h3>
              <p className="text-gray-700 leading-relaxed">
                物件評価や市場動向分析のためのデータ分散、現地調査や査定業務の非効率性、リアルタイムな情報更新の遅れが指摘されています。
              </p>
            </div>
            <div className="bg-[#e9f4fb] rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-bold text-[#0e4a7b] mb-4">小売業</h3>
              <p className="text-gray-700 leading-relaxed">
                分散した売上・在庫・顧客データの統合、需要予測の精度向上、データ品質やセキュリティ、データ活用スキルの不足が共通課題です。
              </p>
            </div>
          </div>
          <div className="text-center">
            <div className="inline-block bg-[#0e4a7b] text-white px-8 py-4 rounded-lg font-bold text-xl">
              Quick Suiteを活用して様々な課題を解決します！
            </div>
          </div>
        </div>
      </section>

      {/* Quick Suiteとは */}
      <section className="bg-[#f8fafd] py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0e4a7b] text-center mb-8">
              Amazon Quick Suite とは
            </h2>
            <div className="h-1 w-20 bg-[#1e90ff] mx-auto mb-8"></div>
            <p className="text-gray-700 text-lg leading-relaxed">
              Quick Suiteは、データ収集・統合からAI分析、現場ワークフロー自動化、ダッシュボード可視化、セキュリティ強化までをワンストップで提供。業種ごとに最適化されたソリューションで、属人化の解消、業務効率化、迅速な意思決定を支援します。
            </p>
          </div>
        </div>
      </section>

      {/* Quick Suiteを構成する５つの柱 */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0e4a7b] text-center mb-4">
            Quick Suiteを構成する５つの柱
          </h2>
          <div className="h-1 w-20 bg-[#1e90ff] mx-auto mb-12"></div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">📊</div>
              <h3 className="font-bold text-lg mb-3 text-[#0e4a7b]">データ収集・統合</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                IoTや現場システム、各種業務データを自動で一元化し分析基盤を構築。
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">📈</div>
              <h3 className="font-bold text-lg mb-3 text-[#0e4a7b]">可視化ダッシュボード</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                Amazon QuickSightで複雑なデータも直感的なグラフやレポートで可視化。
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">⚙️</div>
              <h3 className="font-bold text-lg mb-3 text-[#0e4a7b]">ワークフロー自動化・作業ストック</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                現場や管理部門の作業フローを自動化し、ナレッジや作業履歴をストック化。
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🤖</div>
              <h3 className="font-bold text-lg mb-3 text-[#0e4a7b]">AI活用による高度分析</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                生成AIや機械学習による異常検知・予測・レポート自動生成などを実現。
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🔒</div>
              <h3 className="font-bold text-lg mb-3 text-[#0e4a7b]">セキュリティ・ガバナンス</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                AWSの高水準なセキュリティ基準で、情報漏洩や不正アクセスを防止。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 業界別活用イメージ */}
      <section className="bg-[#f8fafd] py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0e4a7b] text-center mb-4">
            業界別活用イメージ
          </h2>
          <div className="h-1 w-20 bg-[#1e90ff] mx-auto mb-12"></div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1720036236694-d0a231c52563?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYWN0b3J5JTIwbWFudWZhY3R1cmluZyUyMGlvdHxlbnwxfHx8fDE3NzA2ODc4MTB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="製造業のイメージ"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#0e4a7b] mb-4">製造業</h3>
                <p className="text-gray-700 leading-relaxed">
                  IoTセンサーや生産ラインのデータをリアルタイムに可視化し、不良率低減や設備保全、技術継承を支援。
                </p>
              </div>
            </div>
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFsJTIwZXN0YXRlJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzcwNjg3ODEwfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="不動産業のイメージ"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#0e4a7b] mb-4">不動産業</h3>
                <p className="text-gray-700 leading-relaxed">
                  物件データや市場動向を一元管理し、AIによる価格査定や現地調査の効率化を実現。
                </p>
              </div>
            </div>
            <div className="bg-white rounded-lg overflow-hidden shadow-sm">
              <ImageWithFallback 
                src="https://images.unsplash.com/photo-1619496140817-ccc97b892d0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRhaWwlMjBzdG9yZSUyMHNob3BwaW5nfGVufDF8fHx8MTc3MDYzMjU0MXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="小売業のイメージ"
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-[#0e4a7b] mb-4">小売業</h3>
                <p className="text-gray-700 leading-relaxed">
                  複数店舗の売上・在庫・顧客データを統合し、需要予測やパーソナライズ施策を強化。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 既存BIツールとの違い */}
      <section className="bg-[#f8fafd] py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0e4a7b] text-center mb-8">
              既存BIツールとの違い
            </h2>
            <div className="h-1 w-20 bg-[#1e90ff] mx-auto mb-8"></div>
            
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="bg-white rounded-lg overflow-hidden shadow-sm">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGRhc2hib2FyZCUyMGFuYWx5dGljc3xlbnwxfHx8fDE3NzA2NzQ4MjF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="ダッシュボード分析のイメージ"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#0e4a7b] mb-4">従来のBIツール</h3>
                  <p className="text-gray-700 leading-relaxed">
                    データ可視化・分析に特化したツール。レポート作成やダッシュボード表示が主な機能。
                  </p>
                </div>
              </div>
              
              <div className="bg-white rounded-lg overflow-hidden shadow-sm border-2 border-[#1e90ff]">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1762427354251-f008b64dbc32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwdmlzdWFsaXphdGlvbiUyMGNoYXJ0fGVufDF8fHx8MTc3MDU4MDcyOHww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Quick Suiteのイメージ"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#0e4a7b] mb-4">Quick Suite</h3>
                  <p className="text-gray-700 leading-relaxed">
                    可視化に加え、ワークフロー自動化、AI活用、リアルタイム連携、セキュリティ強化を一体化。
                  </p>
                </div>
              </div>
            </div>
            
            <p className="text-gray-700 text-lg leading-relaxed">
              Quick Suiteは、単なるBIツール（データ可視化・分析）に留まらず、ワークフロー自動化やAI活用、現場データのリアルタイム連携、ナレッジストック、セキュリティ強化までを一体化。業務現場と経営層をつなぐ全社的なデータ活用基盤をワンストップで提供します。
            </p>
          </div>
        </div>
      </section>

      {/* アイレットが選ばれる理由 */}
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0e4a7b] text-center mb-4">
            アイレットが選ばれる理由
          </h2>
          <div className="h-1 w-20 bg-[#1e90ff] mx-auto mb-12"></div>
          <div className="space-y-12 max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-2/3">
                <h3 className="text-2xl font-bold text-[#0e4a7b] mb-4">
                  世界トップレベルのクラウド導入・設計・運用ノウハウと実績
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  アイレットは、AWSパートナーネットワーク（APN）において、2013年に日本初のAPNプレミアコンサルティンパートナーの1社として認定され、その後も現在まで保持しています。世界的にもトップレベルのクラウドプロバイダから認められたアイレットだからこそ、クラウドに関する様々な課題を解決する、質の高いフルマネージド・サービスを提供できるのです。
                </p>
              </div>
              <div className="md:w-1/3">
                <div className="bg-[#e9f4fb] p-6 rounded-lg text-center">
                  <p className="text-sm font-semibold text-[#0e4a7b]">AWSプレミアティア<br />サービスパートナー</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-2/3">
                <h3 className="text-2xl font-bold text-[#0e4a7b] mb-4">
                  企画・デザイン、システム開発からインフラ構築・運用までワンストップで提供
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  インフラ構築・システム開発・デザイン制作など、あらゆる分野における専門チームが揃っており、総合的なサービスをワンストップで提供することが可能です。社内各チーム間で連携できることで組織力とシナジーを最大限に発揮し、お客様の負担を最小限に抑えながら、スピーディにサイトを立ち上げプロジェクトを成功に導きます。
                </p>
              </div>
              <div className="md:w-1/3">
                <div className="bg-[#e9f4fb] p-6 rounded-lg">
                  <p className="text-sm text-gray-700">1,500名規模の<br />エンジニア体制</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="md:w-2/3">
                <h3 className="text-2xl font-bold text-[#0e4a7b] mb-4">
                  高度なクリエイティブ力と技術力を駆使してビジネスにおける課題を解決
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  これまで長年に渡り、多くの実績を積み重ねてきました。すべてのチームが新しい技術を探求し、広い分野に携わってきたことで、幅広い技術力、ノウハウを蓄積しています。それぞれの分野の経験豊富なプロフェッショナルが、あらゆる側面からお客様と真摯に向き合い、ビジネス課題を解決に導きます。
                </p>
              </div>
              <div className="md:w-1/3">
                <div className="bg-[#e9f4fb] p-6 rounded-lg">
                  <p className="text-sm text-gray-700">2003年創業<br />豊富な導入実績</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* お問い合わせセクション */}
      <section className="bg-[#e9f4fb] py-16" id="contact">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0e4a7b] text-center mb-12">
              Quick Suiteの活用ならアイレットにお任せください！
            </h2>
            
            <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
              <div className="text-center mb-8">
                <p className="text-xl font-bold text-[#0e4a7b] mb-4">お電話で今すぐお問い合わせ</p>
                <p className="text-4xl font-bold text-[#0e4a7b] mb-2">
                  <a href="tel:0120677989" className="hover:text-[#1e90ff]">0120-677-989</a>
                </p>
                <p className="text-gray-600">受付時間／平日 10:00〜19:00</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-2xl font-bold text-[#0e4a7b] mb-6 text-center">お問い合わせフォーム</h3>
              <form className="space-y-6">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">会社名 <span className="text-red-500">*</span></label>
                  <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#1e90ff]" required />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">お名前 <span className="text-red-500">*</span></label>
                  <input type="text" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#1e90ff]" required />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">メールアドレス <span className="text-red-500">*</span></label>
                  <input type="email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#1e90ff]" required />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">電話番号 <span className="text-red-500">*</span></label>
                  <input type="tel" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#1e90ff]" required />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">お問い合わせ内容</label>
                  <textarea rows={5} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#1e90ff]"></textarea>
                </div>
                <div className="text-center">
                  <button type="submit" className="bg-[#0e4a7b] text-white px-12 py-4 rounded-full font-bold text-lg hover:bg-[#1e90ff] transition-colors">
                    送信する
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* フッター */}
      <footer className="bg-[#0e4a7b] text-white py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-4">アイレット株式会社</h3>
              <div className="space-y-2 text-sm">
                <p><span className="font-semibold">所在地：</span></p>
                <p>【本社】〒105-6429 東京都港区虎ノ門1-17-1 虎ノ門ヒルズビジネスタワー29F</p>
                <p>【名古屋オフィス】〒450-6418 愛知県名古屋市中村区名駅3-28-12 大名古屋ビルヂング18F</p>
                <p>【大阪オフィス】〒530-0011 大阪府大阪市北区大深町4-20 グランフロント大阪タワーA 27F</p>
                <p>【博多サテライトオフィス】〒812-0012 福岡県博多区博多駅中央街8-1 JRJP博多ビル3F</p>
                <p className="mt-4"><span className="font-semibold">設立：</span>2003年10月15日</p>
                <p><span className="font-semibold">事業内容：</span>クラウドを活用したシステム開発、UI/UX デザイン制作、クラウド設計・構築・運用保守、DX・クラウド開発推進</p>
              </div>
            </div>
            <div className="border-t border-white/20 pt-6 text-center text-sm">
              <p>© 2026 アイレット株式会社 All Rights Reserved.</p>
            </div>
          </div>
        </div>
      </footer>

      {/* ページトップボタン */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-[#0e4a7b] text-white p-4 rounded-full shadow-lg hover:bg-[#1e90ff] transition-colors z-50"
        aria-label="ページトップへ"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </div>
  );
}