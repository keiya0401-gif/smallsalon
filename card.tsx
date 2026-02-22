import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Sparkles, Heart, Shield, Gift } from "lucide-react"

export default function TreatmentsPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#faf8f5] to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-6">MENU</h1>
          <p className="text-lg text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed max-w-2xl mx-auto">
            お一人おひとりの肌質や悩みに合わせた、オーダーメイドの施術をご提供いたします。最新の美容技術と豊富な経験で、理想の美肌へと導きます。
          </p>
        </div>
      </section>

      {/* Skin Improvement Course Section */}
      <section id="skin-improvement" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-[family-name:var(--font-noto-sans)] font-light text-center text-gray-800 mb-4">
            肌質改善フェイシャル
          </h2>
          <p className="text-center text-gray-600 font-[family-name:var(--font-noto-sans)] font-light mb-12">
            （シミ・乾燥・赤み・ごわつき・角質ケア など）
          </p>

          {/* ハリ・潤いケアコース */}
          <div className="mb-16">
            <h3 className="font-serif text-2xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-6">
              ▪️ハリ・潤いケアコース
            </h3>
            <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed mb-8">
              LDM（高密度超音波）で細胞をマッサージ活性化。乾燥・赤みケア・巡り・潤い改善など様々なお悩みに優しくアプローチ。表情筋ケアや、小顔調整を組み合わせるのでリフトアップ感も◎<br />
              まずは土台から整えたいという方に。
            </p>
            <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed mb-8">
              初回料金¥14,500/2回目以降¥16,000
            </p>

            {/* デスクトップテーブル */}
            <div className="hidden md:block">
              <table className="w-full border-collapse bg-white rounded-3xl shadow-sm overflow-hidden">
                <thead>
                  <tr className="bg-[#faf8f5]">
                    <th className="border border-[#e8e3db] px-6 py-4 text-center font-[family-name:var(--font-noto-sans)] font-light text-gray-800">初回料金</th>
                    <th className="border border-[#e8e3db] px-6 py-4 text-center font-[family-name:var(--font-noto-sans)] font-light text-gray-800">2回目以降</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-[#faf8f5]">
                    <td className="border border-[#e8e3db] px-6 py-4 text-center font-[family-name:var(--font-noto-sans)] font-light text-gray-800">¥14,500</td>
                    <td className="border border-[#e8e3db] px-6 py-4 text-center font-[family-name:var(--font-noto-sans)] font-light text-gray-800">¥16,000</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* モバイルカード */}
            <div className="md:hidden bg-white rounded-3xl shadow-sm p-6">
              <div className="space-y-3">
                <div className="flex justify-between items-center pb-3 border-b border-[#e8e3db]">
                  <span className="text-sm font-[family-name:var(--font-noto-sans)] font-light text-gray-600">初回料金</span>
                  <span className="font-[family-name:var(--font-noto-sans)] font-light text-gray-800">¥14,500</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-[family-name:var(--font-noto-sans)] font-light text-gray-600">2回目以降</span>
                  <span className="font-[family-name:var(--font-noto-sans)] font-light text-gray-800">¥16,000</span>
                </div>
              </div>
            </div>
          </div>

          {/* 毛穴・肌荒れケアコース */}
          <div className="mb-16">
            <h3 className="font-serif text-2xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-6">
              ▪️毛穴・肌荒れケアコース
            </h3>
            <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed mb-8">
              プラズマの力で肌を活性化。高密度超音波との組み合わせで肌荒れだけでなく潤いケアも◎<br />
              ニキビなどの肌荒れ・赤ら顔・肌のハリ・くすみ・色素沈着など肌環境を整えて、肌本来の働きを負担なく立て直したい方に。<br />
              美容導入効果も高いので肌状態に合わせたケアが可能です。
            </p>
            <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed mb-8">
              初回料金¥17,000/2回目以降¥18,500
            </p>

            {/* デスクトップテーブル */}
            <div className="hidden md:block">
              <table className="w-full border-collapse bg-white rounded-3xl shadow-sm overflow-hidden">
                <thead>
                  <tr className="bg-[#faf8f5]">
                    <th className="border border-[#e8e3db] px-6 py-4 text-center font-[family-name:var(--font-noto-sans)] font-light text-gray-800">初回料金</th>
                    <th className="border border-[#e8e3db] px-6 py-4 text-center font-[family-name:var(--font-noto-sans)] font-light text-gray-800">2回目以降</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-[#faf8f5]">
                    <td className="border border-[#e8e3db] px-6 py-4 text-center font-[family-name:var(--font-noto-sans)] font-light text-gray-800">¥17,000</td>
                    <td className="border border-[#e8e3db] px-6 py-4 text-center font-[family-name:var(--font-noto-sans)] font-light text-gray-800">¥18,500</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* モバイルカード */}
            <div className="md:hidden bg-white rounded-3xl shadow-sm p-6">
              <div className="space-y-3">
                <div className="flex justify-between items-center pb-3 border-b border-[#e8e3db]">
                  <span className="text-sm font-[family-name:var(--font-noto-sans)] font-light text-gray-600">初回料金</span>
                  <span className="font-[family-name:var(--font-noto-sans)] font-light text-gray-800">¥17,000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-[family-name:var(--font-noto-sans)] font-light text-gray-600">2回目以降</span>
                  <span className="font-[family-name:var(--font-noto-sans)] font-light text-gray-800">¥18,500</span>
                </div>
              </div>
            </div>
          </div>

          {/* 肌育×角質ケアコース（ダクトピール） */}
          <div>
            <h3 className="font-serif text-2xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-6">
              ▪️肌育×角質ケアコース（ダクトピール）
            </h3>
            <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed mb-8">
              韓国生まれの特許技術を取得した低刺激ピーリング。余分な角質だけを除去しながら、乳酸菌や高濃度美容成分でお肌の再生、バリア機能を高めます。シワ・美白・抗炎症作用・アンチエイジング効果も優れたピーリングです。<br />
              肌状態に合わせて高密度超音波やプラズマを組み合わせる事でよりお悩み別に特化したフェイシャルコース。
            </p>
            <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed mb-8">
              初回料金¥18,000/2回目以降¥19,500
            </p>

            {/* デスクトップテーブル */}
            <div className="hidden md:block">
              <table className="w-full border-collapse bg-white rounded-3xl shadow-sm overflow-hidden">
                <thead>
                  <tr className="bg-[#faf8f5]">
                    <th className="border border-[#e8e3db] px-6 py-4 text-center font-[family-name:var(--font-noto-sans)] font-light text-gray-800">初回料金</th>
                    <th className="border border-[#e8e3db] px-6 py-4 text-center font-[family-name:var(--font-noto-sans)] font-light text-gray-800">2回目以降</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-[#faf8f5]">
                    <td className="border border-[#e8e3db] px-6 py-4 text-center font-[family-name:var(--font-noto-sans)] font-light text-gray-800">¥18,000</td>
                    <td className="border border-[#e8e3db] px-6 py-4 text-center font-[family-name:var(--font-noto-sans)] font-light text-gray-800">¥19,500</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* モバイルカード */}
            <div className="md:hidden bg-white rounded-3xl shadow-sm p-6">
              <div className="space-y-3">
                <div className="flex justify-between items-center pb-3 border-b border-[#e8e3db]">
                  <span className="text-sm font-[family-name:var(--font-noto-sans)] font-light text-gray-600">初回料金</span>
                  <span className="font-[family-name:var(--font-noto-sans)] font-light text-gray-800">¥18,000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-[family-name:var(--font-noto-sans)] font-light text-gray-600">2回目以降</span>
                  <span className="font-[family-name:var(--font-noto-sans)] font-light text-gray-800">¥19,500</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* たるみ改善フェイシャル section */}
      <section id="sagging-improvement" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#faf8f5]">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl md:text-4xl font-[family-name:var(--font-noto-sans)] font-light text-center text-gray-800 mb-4">
            たるみ改善フェイシャル
          </h2>
          <p className="text-center text-gray-600 font-[family-name:var(--font-noto-sans)] font-light mb-12">
            （ほうれい線・目の下の弛み・フェイスラインなど）
          </p>

          {/* 小顔・弛み改善コース */}
          <div className="mb-16">
            <h3 className="font-serif text-2xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-6 text-center">
              ■ 小顔・弛み改善コース
            </h3>

            <div className="bg-white rounded-3xl p-6 shadow-sm mb-8">
              <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed mb-4 text-center">
                独自の光エネルギーで深層にアプローチ出来るチタニウムリフティング。更に高密度超音波と小顔調整を組み合わせた弛みに特化したフェイシャルコース。
              </p>
              <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed mb-4 text-center">
                弛み・お肌や毛穴の引き締めと同時に潜在のメラニンにアプローチ。
              </p>
              <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed mb-4 text-center">
                弛み・引き締め・美白が一度で出来る医療発想の施術。痛みやダウンタイムがほぼないのが特徴です。
              </p>
              <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed text-center">
                高密度超音波との組み合わせで、より潤い・ハリ感UPなど美肌効果も◎
              </p>
            </div>

            {/* デスクトップテーブル */}
            <div className="hidden md:block">
              <table className="w-full border-collapse bg-white rounded-3xl shadow-sm overflow-hidden">
                <thead>
                  <tr className="bg-[#faf8f5]">
                    <th className="border border-[#e8e3db] px-6 py-4 text-center font-[family-name:var(--font-noto-sans)] font-light text-gray-800">初回料金</th>
                    <th className="border border-[#e8e3db] px-6 py-4 text-center font-[family-name:var(--font-noto-sans)] font-light text-gray-800">2回目以降</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-[#faf8f5]">
                    <td className="border border-[#e8e3db] px-6 py-4 text-center font-[family-name:var(--font-noto-sans)] font-light text-gray-800">¥19,000</td>
                    <td className="border border-[#e8e3db] px-6 py-4 text-center font-[family-name:var(--font-noto-sans)] font-light text-gray-800">¥21,000</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* モバイルカード */}
            <div className="md:hidden bg-white rounded-3xl shadow-sm p-6">
              <div className="space-y-3">
                <div className="flex justify-between items-center pb-3 border-b border-[#e8e3db]">
                  <span className="text-sm font-[family-name:var(--font-noto-sans)] font-light text-gray-600">初回料金</span>
                  <span className="font-[family-name:var(--font-noto-sans)] font-light text-gray-800">¥19,000</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-[family-name:var(--font-noto-sans)] font-light text-gray-600">2回目以降</span>
                  <span className="font-[family-name:var(--font-noto-sans)] font-light text-gray-800">¥21,000</span>
                </div>
              </div>
            </div>
          </div>

          {/* その他オプションメニュー */}
          <div id="option-menu">
            <h3 className="font-serif text-2xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-6 text-center">
              その他オプションメニュー
            </h3>

            <h4 className="font-serif text-xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-4 text-center">
              ■ 低周波シミケア
            </h4>

            <div className="bg-white rounded-3xl p-6 shadow-sm mb-8">
              <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed mb-4 text-center">
                ペン型の専用機器で、シミにやさしい低周波を当て、古い角質とともにメラニンを自然に排出しやすくするケアです。
              </p>
              <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed mb-4 text-center">
                痛みやダウンタイムが少なく、施術後すぐにメイク可能です。
              </p>
              <p className="text-gray-600 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed mb-4 text-center">
                レーザーができない方や、刺激に不安のある方でも受けられるやさしいシミケアで、再発しにくい肌環境に整えることができます。
              </p>
              <p className="text-[#9ca89f] font-[family-name:var(--font-noto-sans)] font-light leading-relaxed text-center mt-6">
                全てのコースに¥3,300で追加可能
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Titanium Lift Course Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-1 lg:order-1">
              <Badge className="mb-4 bg-[#faf8f5] text-[#9ca89f] hover:bg-[#faf8f5] border-[#e8e3db]">最新技術</Badge>
              <h2 className="font-serif text-3xl md:text-4xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-6">チタニウムリフト</h2>
              <p className="text-gray-600 mb-4 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
                3つの深層アプローチ波長を用いた独自の「アレイズライト」という光エネルギーが、お肌の奥深くまで均一に広がり、リフトアップ・表皮の引き締め・美白・コラーゲン生成・産毛ケアを一度の施術で叶える、医療発想の施術です。
              </p>
              <p className="text-gray-600 mb-6 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
                高密度超音波と組み合わせることで、より高い相乗効果を発揮します。ハイフとポテンツァを合わせたような施術と言われていますが、痛みやダウンタイムがほぼないのが特徴です。
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <Sparkles className="h-5 w-5 text-[#9ca89f] mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800">フェイスラインの引き締め</h4>
                    <p className="text-sm text-gray-600 font-[family-name:var(--font-noto-sans)] font-light">たるみを改善し、シャープなフェイスラインを実現</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Heart className="h-5 w-5 text-[#9ca89f] mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800">ハリ・弾力アップ</h4>
                    <p className="text-sm text-gray-600 font-[family-name:var(--font-noto-sans)] font-light">コラーゲン生成を促進し、若々しい肌へ</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Shield className="h-5 w-5 text-[#9ca89f] mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800">毛穴の引き締め</h4>
                    <p className="text-sm text-gray-600 font-[family-name:var(--font-noto-sans)] font-light">開いた毛穴を目立たなくし、滑らかな肌質に</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="order-2 lg:order-2">
              <div className="relative">
                <div className="rounded-3xl overflow-hidden shadow-sm">
                  <img
                    src="/titanium-lift-gled.png"
                    alt="GLED チタニウムリフト - リフトアップ感・タイトニング感・ブライトニング感"
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Peeling Section */}
      <section id="peeling" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#faf8f5]">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="relative">
                <div className="rounded-3xl overflow-hidden shadow-sm">
                  <img
                    src="/images/doctor-peel-product.jpg"
                    alt="Doctor Peel Professional For Face - ダクトピール製品"
                    className="w-full h-auto object-contain bg-[#faf8f5]"
                  />
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <Badge className="mb-4 bg-[#f5f1eb] text-[#9ca89f] hover:bg-[#f5f1eb] border-[#e8e3db]">敏感肌対応</Badge>
              <h2 className="font-serif text-3xl md:text-4xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-6">ダクトピール</h2>
              <p className="text-gray-600 mb-4 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
                ダクトピール（Dactor
                Peel）は、韓国発の次世代ピーリングです。肌の「導管（ダクト）」に働きかけ、古い角質や毛穴汚れを優しく除去しながら、高濃度のエクソソームや乳酸菌成分で肌を満たす「Peel
                & Fill」発想の美容施術です。
              </p>
              <p className="text-gray-600 mb-6 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
                従来のピーリングのような強い刺激やダウンタイムが少なく、敏感肌の方も安心してお受けいただけます。シミ・くすみ・ニキビ・毛穴・ハリ不足など、多様な肌悩みに対応し、回数を重ねるごとに肌質改善が期待できるのが特徴です。
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start space-x-3">
                  <Sparkles className="h-5 w-5 text-[#9ca89f] mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800">肌のくすみ・ざらつき改善</h4>
                    <p className="text-sm text-gray-600 font-[family-name:var(--font-noto-sans)] font-light">古い角質を除去し、明るい肌へ</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Heart className="h-5 w-5 text-[#9ca89f] mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800">毛穴の黒ずみ・詰まり解消</h4>
                    <p className="text-sm text-gray-600 font-[family-name:var(--font-noto-sans)] font-light">毛穴の汚れを優しく除去</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Shield className="h-5 w-5 text-[#9ca89f] mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-800">化粧品の浸透力アップ</h4>
                    <p className="text-sm text-gray-600 font-[family-name:var(--font-noto-sans)] font-light">スキンケア効果を最大化</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Payment Options */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-3xl font-[family-name:var(--font-noto-sans)] font-light text-center text-gray-800 mb-12">お支払い方法</h2>

          <div className="flex justify-center">
            <Card className="shadow-sm rounded-3xl max-w-md w-full">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-[#f5f1eb] rounded-full flex items-center justify-center">
                    <Gift className="h-4 w-4 text-[#9ca89f]" />
                  </div>
                  <span className="font-[family-name:var(--font-noto-sans)] font-light">お支払い方法</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-gray-600 font-[family-name:var(--font-noto-sans)] font-light">
                  <li>• 現金でのお支払い</li>
                  <li>• クレジットカードのタッチ決済</li>
                </ul>
              </CardContent>
            </Card>
          </div>
          {/* </CHANGE> */}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-[#faf8f5] to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-serif text-3xl font-[family-name:var(--font-noto-sans)] font-light text-gray-800 mb-6">お肌のお悩み、お気軽にご相談ください</h2>
          <p className="text-gray-600 mb-8 font-[family-name:var(--font-noto-sans)] font-light leading-relaxed">
            初回カウンセリングでは、お肌の状態を詳しく拝見し、最適な施術プランをご提案いたします。敏感肌の方や初めての方も安心してお越しください。
          </p>
          <Button asChild size="lg" className="bg-[#9ca89f] hover:bg-[#8a9688] rounded-full shadow-sm">
            <Link href="/contact">無料カウンセリング予約</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
